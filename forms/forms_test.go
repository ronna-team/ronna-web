package main

import (
	"bufio"
	"cmp"
	"context"
	"crypto/tls"
	"errors"
	"io"
	"mime"
	"mime/quotedprintable"
	"net"
	"net/http"
	"net/http/httptest"
	"net/mail"
	"os"
	"slices"
	"strings"
	"sync"
	"testing"
	"testing/synctest"
	"time"
)

type stubCaptcha struct {
	score float64
	err   error
}

func (s stubCaptcha) verify(context.Context, string) (float64, error) { return s.score, s.err }

type stubStore struct {
	got []request
	err error
}

func (s *stubStore) add(r request) error { s.got = append(s.got, r); return s.err }
func (s *stubStore) status() string      { return "ok" }

const goodForm = `{"token":"t","name":" Aziz ","contactType":"Telefon","contact":"+998 90 123 45 67","service":"ERP va CRM","details":"Ombor\nva savdo","page":"/services/erp/","language":"uz","consent":true}`

func post(h http.Handler, body string, edit ...func(*http.Request)) int {
	r := httptest.NewRequest("POST", "/api/request", strings.NewReader(body))
	r.Header.Set("Content-Type", "application/json")
	for _, e := range edit {
		e(r)
	}
	w := httptest.NewRecorder()
	h.ServeHTTP(w, r)
	return w.Code
}

func TestHandlerStatus(t *testing.T) {
	ok := stubCaptcha{score: 0.9}
	for name, c := range map[string]struct {
		captcha stubCaptcha
		body    string
		edit    func(*http.Request)
		saveErr error
		want    int
		saved   int
	}{
		"accepted":           {captcha: ok, body: goodForm, want: 202, saved: 1},
		"no token":           {captcha: ok, body: strings.Replace(goodForm, `"t"`, `""`, 1), want: 403},
		"rejected by google": {captcha: stubCaptcha{err: errRejected}, body: goodForm, want: 403},
		"google unreachable": {captcha: stubCaptcha{err: errors.New("timeout")}, body: goodForm, want: 503},
		"disk full":          {captcha: ok, body: goodForm, saveErr: errors.New("full"), want: 503, saved: 1},
		"not json":           {captcha: ok, body: `name=x`, want: 400},
		"no name":            {captcha: ok, body: strings.Replace(goodForm, " Aziz ", " ", 1), want: 400},
		"no consent":         {captcha: ok, body: strings.Replace(goodForm, `"consent":true`, `"consent":false`, 1), want: 400},
		"consent left out":   {captcha: ok, body: strings.Replace(goodForm, `,"consent":true`, "", 1), want: 400},
		"too large":          {captcha: ok, body: strings.Replace(goodForm, "Ombor", strings.Repeat("x", maxBody), 1), want: 400},
		"details too long":   {captcha: ok, body: strings.Replace(goodForm, "Ombor", strings.Repeat("x", 3001), 1), want: 400},
		"form from elsewhere": {captcha: ok, body: goodForm, want: 400,
			edit: func(r *http.Request) { r.Header.Set("Content-Type", "text/plain") }},
		"wrong method": {captcha: ok, body: goodForm, want: 405, edit: func(r *http.Request) { r.Method = "GET" }},
	} {
		t.Run(name, func(t *testing.T) {
			s := &stubStore{err: c.saveErr}
			edit := c.edit
			if edit == nil {
				edit = func(*http.Request) {}
			}
			if got := post(newHandler(c.captcha, s), c.body, edit); got != c.want || len(s.got) != c.saved {
				t.Fatalf("status %d, saved %d; want %d, %d", got, len(s.got), c.want, c.saved)
			}
		})
	}
}

func TestHandlerCleansAndLimits(t *testing.T) {
	s := &stubStore{}
	h := newHandler(stubCaptcha{score: 0.7}, s)
	from := func(xff string) func(*http.Request) {
		return func(r *http.Request) { r.Header.Set("X-Forwarded-For", xff) }
	}
	for i := range maxTries {
		if got := post(h, goodForm, from("6.6.6.6, 1.2.3.4")); got != 202 {
			t.Fatalf("try %d: %d", i, got)
		}
	}
	if s.got[0].Name != "Aziz" || s.got[0].Score != 0.7 || s.got[0].Details != "Ombor\nva savdo" {
		t.Errorf("saved %+v", s.got[0])
	}
	if got := post(h, goodForm, from("7.7.7.7, 1.2.3.4")); got != 429 {
		t.Errorf("a made-up first hop got round the limit: %d", got)
	}
	if got := post(h, goodForm, from("1.2.3.5")); got != 202 {
		t.Errorf("another visitor was stopped: %d", got)
	}
}

func TestClientKeyGroupsIPv6(t *testing.T) {
	key := func(ip string) string {
		r := httptest.NewRequest("POST", "/", nil)
		r.Header.Set("X-Forwarded-For", ip)
		return clientKey(r)
	}
	if key("2001:db8:1:2::1") != key("2001:db8:1:2:ffff::9") || key("2001:db8:1:2::1") == key("2001:db8:1:3::1") {
		t.Error("IPv6 must count by /64")
	}
}

func TestLimiterForgets(t *testing.T) {
	l, now := &limiter{max: 1, window: time.Minute}, time.Now()
	if !l.allow("a", now) || l.allow("a", now.Add(59*time.Second)) || !l.allow("a", now.Add(time.Minute)) {
		t.Error("the window must end after a minute")
	}
}

func TestRecaptcha(t *testing.T) {
	for name, c := range map[string]struct {
		answer   string
		status   int
		rejected bool
		failed   bool
	}{
		"good":            {answer: `{"success":true,"score":0.9,"action":"request","hostname":"ronna.uz"}`},
		"over the quota":  {answer: `{"success":true,"score":0.9,"error-codes":["Over free quota."]}`},
		"low score":       {answer: `{"success":true,"score":0.3,"action":"request","hostname":"ronna.uz"}`, rejected: true},
		"another action":  {answer: `{"success":true,"score":0.9,"action":"login","hostname":"ronna.uz"}`, rejected: true},
		"another site":    {answer: `{"success":true,"score":0.9,"action":"request","hostname":"evil.uz"}`, rejected: true},
		"used twice":      {answer: `{"success":false,"error-codes":["timeout-or-duplicate"]}`, rejected: true},
		"our secret":      {answer: `{"success":false,"error-codes":["invalid-input-secret"]}`, failed: true},
		"google is down":  {answer: `oops`, status: 502, failed: true},
		"not json at all": {answer: `<html>`, failed: true},
	} {
		t.Run(name, func(t *testing.T) {
			srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
				if r.FormValue("secret") != "s" || r.FormValue("response") != "tok" {
					t.Errorf("form %v", r.Form)
				}
				w.WriteHeader(cmp.Or(c.status, 200))
				io.WriteString(w, c.answer)
			}))
			defer srv.Close()
			_, err := recaptcha{Endpoint: srv.URL, Secret: "s", Hosts: []string{"ronna.uz"}, MinScore: 0.5}.verify(t.Context(), "tok")
			if errors.Is(err, errRejected) != c.rejected || (err != nil) != (c.rejected || c.failed) {
				t.Errorf("err = %v", err)
			}
		})
	}
}

// Google's published test secret, over the real network: LIVE=1 go test -run Live -v
func TestRecaptchaLive(t *testing.T) {
	if os.Getenv("LIVE") == "" {
		t.Skip("set LIVE=1 to ask Google")
	}
	c := recaptcha{Endpoint: siteVerifyURL, Secret: "6LeIxAcTAAAAAGG-vFI1TnRWxMZNFuojJ4WifJWe"}
	v, err := c.ask(t.Context(), "any")
	t.Logf("%+v", v)
	if err != nil || !v.Success {
		t.Errorf("test secret: %v", err)
	}
	c.Secret = "wrong"
	if _, err := c.verify(t.Context(), "any"); err == nil || errors.Is(err, errRejected) {
		t.Errorf("wrong secret: %v", err)
	}
}

type flakySender struct {
	mu    sync.Mutex
	down  bool
	bad   string // the name of a request that is always refused
	sent  []string
	tries int
}

func (f *flakySender) send(_ context.Context, r request) error {
	f.mu.Lock()
	defer f.mu.Unlock()
	f.tries++
	if f.down || r.Name == f.bad {
		return errors.New("refused")
	}
	f.sent = append(f.sent, r.Name)
	return nil
}

func TestQueueSurvivesMailFailureAndRestart(t *testing.T) {
	dir := t.TempDir()
	out := &flakySender{down: true}
	q, _ := newQueue(dir, out)
	for _, n := range []string{"bir", "ikki"} {
		if err := q.add(request{Name: n}); err != nil {
			t.Fatal(err)
		}
	}
	if q.flush(t.Context()) == nil || !strings.HasPrefix(q.status(), "2 unsent") {
		t.Fatalf("status %q", q.status())
	}
	out.down = false
	q, _ = newQueue(dir, out) // a restart
	if err := q.flush(t.Context()); err != nil || !slices.Equal(out.sent, []string{"bir", "ikki"}) || q.status() != "ok" {
		t.Errorf("err %v, sent %v, status %q", err, out.sent, q.status())
	}
}

func TestQueueBadRequestDoesNotBlock(t *testing.T) {
	out := &flakySender{bad: "bir"}
	q, _ := newQueue(t.TempDir(), out)
	for _, n := range []string{"bir", "ikki", "uch"} {
		_ = q.add(request{Name: n})
	}
	_, _ = q.flush(t.Context()), q.flush(t.Context())
	if !slices.Equal(out.sent, []string{"ikki", "uch"}) {
		t.Errorf("sent %v", out.sent)
	}
}

func TestQueueRunRetriesWithGrowingPauses(t *testing.T) {
	synctest.Test(t, func(t *testing.T) {
		out := &flakySender{down: true}
		q, _ := newQueue(t.TempDir(), out)
		_ = q.add(request{Name: "bir"})
		ctx, cancel := context.WithCancel(t.Context())
		defer cancel()
		go q.run(ctx)
		time.Sleep(8 * time.Minute) // tries at 0 (twice: the start and the wake), 1 or 2, 3 or 4 ... minutes
		synctest.Wait()
		out.mu.Lock()
		if out.tries < 4 || out.tries > 5 {
			t.Errorf("%d tries in 8 minutes", out.tries)
		}
		out.down = false
		out.mu.Unlock()
		time.Sleep(20 * time.Minute)
		synctest.Wait()
		if q.status() != "ok" {
			t.Error(q.status())
		}
	})
}

func TestQueueIsBounded(t *testing.T) {
	q, _ := newQueue(t.TempDir(), nil)
	for i := range maxPending {
		if err := os.WriteFile(q.dir+"/"+strings.Repeat("a", 3)+string(rune('0'+i/100))+time.Duration(i).String()+".json", nil, 0o600); err != nil {
			t.Fatal(err)
		}
	}
	if q.add(request{}) == nil {
		t.Error("a full queue must say no")
	}
}

func TestMessageCannotBeForged(t *testing.T) {
	r := request{ID: "1", Name: "Aziz\r\nBcc: x@evil.uz", ContactType: "Email", Contact: "aziz@example.uz", Service: "Sun'iy intellekt", Details: "Salom\r\n.\r\nBcc: y@evil.uz", Received: time.Now(), Consent: true}
	if err := r.clean(); err != nil {
		t.Fatal(err)
	}
	m, err := mail.ReadMessage(strings.NewReader(string(smtpSender{From: "sayt@ronna.uz", To: "ariza@ronna.uz"}.message(r))))
	if err != nil {
		t.Fatal(err)
	}
	if body, _ := io.ReadAll(quotedprintable.NewReader(m.Body)); !strings.Contains(string(body), "Rozilik: berilgan") {
		t.Errorf("the mail does not say that consent was given:\n%s", body)
	}
	subject, _ := new(mime.WordDecoder).DecodeHeader(m.Header.Get("Subject"))
	if m.Header.Get("Bcc") != "" || m.Header.Get("Reply-To") != "<aziz@example.uz>" || subject != "Yangi ariza: Aziz Bcc: x@evil.uz, Sun'iy intellekt" {
		t.Errorf("headers %v, subject %q", m.Header, subject)
	}
}

func TestSMTPSend(t *testing.T) {
	// httptest carries a ready certificate for example.com and 127.0.0.1
	web := httptest.NewTLSServer(nil)
	defer web.Close()
	client := web.Client().Transport.(*http.Transport).TLSClientConfig.Clone()
	client.ServerName = "example.com"

	for _, mode := range []string{"starttls", "implicit", "plain"} {
		addr, got := fakeSMTP(t, web.TLS, mode)
		host, port, _ := net.SplitHostPort(addr)
		s := smtpSender{Host: host, Port: port, User: "u", Pass: "p", From: "sayt@ronna.uz", To: "ariza@ronna.uz", ImplicitTLS: mode == "implicit", TLS: client}
		err := s.send(t.Context(), request{ID: "42", Name: "Aziz", Contact: "@aziz", Received: time.Now()})
		log := <-got
		if mode == "plain" {
			if err == nil || strings.Contains(log, "AUTH") {
				t.Errorf("a server without TLS must not get the password: %v\n%s", err, log)
			}
			continue
		}
		if err != nil || !strings.Contains(log, "RCPT TO:<ariza@ronna.uz>") || !strings.Contains(log, "Message-ID: <42@ronna.uz>") {
			t.Errorf("%s: err %v\n%s", mode, err, log)
		}
	}
}

// fakeSMTP takes one connection and returns everything the client said.
func fakeSMTP(t *testing.T, conf *tls.Config, mode string) (string, <-chan string) {
	ln, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		t.Fatal(err)
	}
	got := make(chan string, 1)
	go func() {
		defer ln.Close()
		conn, _ := ln.Accept()
		if mode == "implicit" {
			conn = tls.Server(conn, conf)
		}
		defer func() { conn.Close() }()
		var log strings.Builder
		defer func() { got <- log.String() }()
		in, data := bufio.NewReader(conn), false
		say := func(s string) { io.WriteString(conn, s+"\r\n") }
		say("220 test")
		for {
			line, err := in.ReadString('\n')
			if err != nil {
				return
			}
			log.WriteString(line)
			switch cmd := strings.ToUpper(strings.Fields(line + " .")[0]); {
			case data:
				if line == ".\r\n" {
					data = false
					say("250 taken")
				}
			case cmd == "EHLO":
				if _, secure := conn.(*tls.Conn); secure {
					say("250-test\r\n250 AUTH PLAIN")
				} else if mode == "starttls" {
					say("250-test\r\n250 STARTTLS")
				} else {
					say("250-test\r\n250 AUTH PLAIN")
				}
			case cmd == "STARTTLS" && mode == "starttls":
				say("220 go")
				conn = tls.Server(conn, conf)
				in = bufio.NewReader(conn)
			case cmd == "STARTTLS":
				say("502 no")
			case cmd == "AUTH":
				say("235 ok")
			case cmd == "DATA":
				data = true
				say("354 go")
			case cmd == "QUIT":
				say("221 bye")
				return
			default:
				say("250 ok")
			}
		}
	}()
	return ln.Addr().String(), got
}

func TestConfigNamesWhatIsMissing(t *testing.T) {
	env := map[string]string{"RECAPTCHA_SECRET": "s", "SMTP_HOST": "h", "SMTP_USER": "u", "SMTP_PASS": "p", "MAIL_FROM": "a@ronna.uz", "MAIL_TO": "b@ronna.uz", "STATE_DIRECTORY": "/x"}
	get := func(k string) string { return env[k] }
	if c, err := loadConfig(get); err != nil || c.SMTP.Port != "587" || c.ListenAddr != "127.0.0.1:8090" || len(c.Captcha.Hosts) != 2 {
		t.Fatalf("%+v %v", c, err)
	}
	delete(env, "SMTP_PASS")
	env["MAIL_TO"] = "not an address"
	if _, err := loadConfig(get); err == nil || !strings.Contains(err.Error(), "SMTP_PASS") || !strings.Contains(err.Error(), "MAIL_TO") {
		t.Errorf("err = %v", err)
	}
}
