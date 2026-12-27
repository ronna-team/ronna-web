package main

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"log/slog"
	"net/http"
	"net/url"
	"slices"
	"strings"
	"time"
)

const (
	siteVerifyURL = "https://www.google.com/recaptcha/api/siteverify"
	captchaAction = "request" // the same word as ACTION in send-request.js
)

var errRejected = errors.New("recaptcha: rejected")

// recaptcha verifies tokens of a score-based key.
type recaptcha struct {
	Endpoint string
	Secret   string
	Hosts    []string
	MinScore float64
}

type verdict struct {
	Success  bool     `json:"success"`
	Score    float64  `json:"score"`
	Action   string   `json:"action"`
	Hostname string   `json:"hostname"`
	Errors   []string `json:"error-codes"`
}

// verify returns the score. errRejected means Google or our own checks said no; any other error means the check could not be made.
func (c recaptcha) verify(ctx context.Context, token string) (float64, error) {
	v, err := c.ask(ctx, token)
	if err != nil {
		return 0, fmt.Errorf("recaptcha: %w", err)
	}
	if slices.ContainsFunc(v.Errors, func(e string) bool { return strings.HasSuffix(e, "-input-secret") }) {
		return 0, fmt.Errorf("recaptcha: wrong RECAPTCHA_SECRET: %v", v.Errors)
	}
	if v.Success && len(v.Errors) > 0 {
		slog.Warn("recaptcha passes everybody, probably over the free quota", "errors", v.Errors)
		return v.Score, nil // the static answer is not tied to a page, and Google means it to let visitors through
	}
	if !v.Success || v.Action != captchaAction || !slices.Contains(c.Hosts, v.Hostname) || v.Score < c.MinScore {
		slog.Info("recaptcha rejected", "score", v.Score, "action", v.Action, "hostname", v.Hostname, "errors", v.Errors)
		return v.Score, errRejected
	}
	return v.Score, nil
}

func (c recaptcha) ask(ctx context.Context, token string) (v verdict, err error) {
	ctx, cancel := context.WithTimeout(ctx, 8*time.Second)
	defer cancel()
	form := url.Values{"secret": {c.Secret}, "response": {token}}
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, c.Endpoint, strings.NewReader(form.Encode()))
	if err != nil {
		return v, err
	}
	req.Header.Set("Content-Type", "application/x-www-form-urlencoded")
	res, err := http.DefaultClient.Do(req)
	if err != nil {
		return v, err
	}
	defer res.Body.Close()
	if res.StatusCode != http.StatusOK {
		return v, fmt.Errorf("status %d", res.StatusCode)
	}
	return v, json.NewDecoder(io.LimitReader(res.Body, 1<<16)).Decode(&v)
}
