package main

import (
	"cmp"
	"errors"
	"fmt"
	"net/mail"
	"strconv"
	"strings"
)

type config struct {
	ListenAddr string
	SpoolDir   string
	Captcha    recaptcha
	SMTP       smtpSender
}

// loadConfig reads the environment and reports everything that is missing or wrong at once.
func loadConfig(env func(string) string) (config, error) {
	var errs []error
	need := func(key string) string {
		v := env(key)
		if v == "" {
			errs = append(errs, fmt.Errorf("%s is not set", key))
		}
		return v
	}
	address := func(key string) string {
		v := need(key)
		if a, err := mail.ParseAddress(v); v != "" && (err != nil || a.Address != v) {
			errs = append(errs, fmt.Errorf("%s must be a plain email address", key))
		}
		return v
	}

	score, err := strconv.ParseFloat(cmp.Or(env("RECAPTCHA_MIN_SCORE"), "0.5"), 64)
	if err != nil || score < 0 || score > 1 {
		errs = append(errs, errors.New("RECAPTCHA_MIN_SCORE must be between 0 and 1"))
	}

	cfg := config{
		ListenAddr: cmp.Or(env("LISTEN_ADDR"), "127.0.0.1:8090"),
		SpoolDir:   need("STATE_DIRECTORY"), // set by systemd (StateDirectory=)
		Captcha: recaptcha{
			Endpoint: siteVerifyURL,
			Secret:   need("RECAPTCHA_SECRET"),
			Hosts:    strings.Split(cmp.Or(env("RECAPTCHA_HOSTS"), "ronna.uz,www.ronna.uz"), ","),
			MinScore: score,
		},
		SMTP: smtpSender{
			Host: need("SMTP_HOST"),
			Port: cmp.Or(env("SMTP_PORT"), "587"),
			User: need("SMTP_USER"),
			Pass: need("SMTP_PASS"),
			From: address("MAIL_FROM"),
			To:   address("MAIL_TO"),
		},
	}
	cfg.SMTP.ImplicitTLS = cfg.SMTP.Port == "465"
	return cfg, errors.Join(errs...)
}
