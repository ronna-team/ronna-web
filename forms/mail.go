package main

import (
	"bytes"
	"cmp"
	"context"
	"crypto/tls"
	"fmt"
	"mime"
	"mime/quotedprintable"
	"net"
	"net/mail"
	"net/smtp"
	"strings"
	"time"
)

var tashkent = time.FixedZone("UTC+5", 5*60*60)

// smtpSender hands mail to a provider: with TLS from the first byte (port 465), or after STARTTLS (587 and the rest). The password never travels in the clear.
type smtpSender struct {
	Host, Port, User, Pass string
	From, To               string
	ImplicitTLS            bool
	TLS                    *tls.Config // nil = the usual checks against Host
}

func (s smtpSender) send(ctx context.Context, r request) error {
	ctx, cancel := context.WithTimeout(ctx, 30*time.Second)
	defer cancel()
	raw, err := new(net.Dialer).DialContext(ctx, "tcp", net.JoinHostPort(s.Host, s.Port))
	if err != nil {
		return err
	}
	defer context.AfterFunc(ctx, func() { raw.Close() })()
	conf := cmp.Or(s.TLS, &tls.Config{ServerName: s.Host})
	conn := raw
	if s.ImplicitTLS {
		conn = tls.Client(raw, conf)
	}
	c, err := smtp.NewClient(conn, s.Host)
	if err != nil {
		conn.Close()
		return err
	}
	defer c.Close()

	if !s.ImplicitTLS {
		if err := c.StartTLS(conf); err != nil {
			return fmt.Errorf("starttls: %w", err)
		}
	}
	if err := c.Auth(smtp.PlainAuth("", s.User, s.Pass, s.Host)); err != nil {
		return fmt.Errorf("auth: %w", err)
	}
	if err := c.Mail(s.From); err != nil {
		return err
	}
	if err := c.Rcpt(s.To); err != nil {
		return err
	}
	w, err := c.Data()
	if err != nil {
		return err
	}
	if _, err := w.Write(s.message(r)); err != nil {
		return err
	}
	if err := w.Close(); err != nil { // the server has taken the mail only after this answer
		return err
	}
	_ = c.Quit()
	return nil
}

// message writes the mail. Everything a visitor typed is either encoded in a header or part of the plain-text body.
func (s smtpSender) message(r request) []byte {
	var b bytes.Buffer
	header := func(k, v string) { fmt.Fprintf(&b, "%s: %s\r\n", k, v) }
	header("From", (&mail.Address{Name: "Ronna sayti", Address: s.From}).String())
	header("To", s.To)
	if a, err := mail.ParseAddress(r.Contact); err == nil && a.Address == r.Contact {
		header("Reply-To", a.String())
	}
	header("Subject", mime.QEncoding.Encode("utf-8", strings.TrimSuffix("Yangi ariza: "+r.Name+", "+r.Service, ", ")))
	header("Date", r.Received.Format(time.RFC1123Z))
	header("Message-ID", "<"+r.ID+"@ronna.uz>") // the same on a retry, so a repeated mail can be told apart
	header("MIME-Version", "1.0")
	header("Content-Type", "text/plain; charset=utf-8")
	header("Content-Transfer-Encoding", "quoted-printable")
	b.WriteString("\r\n")

	q := quotedprintable.NewWriter(&b)
	for _, f := range [][2]string{
		{"Ism", r.Name}, {"Aloqa", strings.TrimPrefix(r.ContactType+": "+r.Contact, ": ")}, {"Xizmat", r.Service},
		{"Sahifa", r.Page + " (" + r.Language + ")"}, {"Vaqt", r.Received.In(tashkent).Format("02.01.2006 15:04")},
		{"Rozilik", map[bool]string{true: "berilgan", false: "yo'q"}[r.Consent]}, {"reCAPTCHA", fmt.Sprintf("%.1f", r.Score)}, {"\nVazifa", r.Details},
	} {
		if f[1] != "" {
			fmt.Fprintf(q, "%s: %s\n", f[0], f[1])
		}
	}
	_ = q.Close() // writes to memory only
	return b.Bytes()
}
