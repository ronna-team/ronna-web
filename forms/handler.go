package main

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"log/slog"
	"mime"
	"net/http"
	"net/netip"
	"strings"
	"time"
)

const (
	maxBody     = 32 << 10
	maxTries    = 10 // per address; mobile operators put many people behind one
	triesWindow = 10 * time.Minute
)

type verifier interface {
	verify(ctx context.Context, token string) (score float64, err error)
}

type store interface {
	add(request) error
	status() string
}

func newHandler(captcha verifier, queue store) http.Handler {
	tries := &limiter{max: maxTries, window: triesWindow}
	mux := http.NewServeMux()
	mux.HandleFunc("POST /api/request", func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(accept(w, r, captcha, queue, tries))
	})
	mux.HandleFunc("GET /healthz", func(w http.ResponseWriter, _ *http.Request) {
		fmt.Fprintln(w, queue.status()) // always 200: a release must not be rolled back because the mail provider is down
	})
	return mux
}

// accept handles one form and returns the status; send-request.js has a message for each.
func accept(w http.ResponseWriter, r *http.Request, captcha verifier, queue store, tries *limiter) int {
	if !tries.allow(clientKey(r), time.Now()) {
		return http.StatusTooManyRequests
	}
	// a JSON body cannot be posted from another site without CORS, which is not offered
	if t, _, _ := mime.ParseMediaType(r.Header.Get("Content-Type")); t != "application/json" {
		return http.StatusBadRequest
	}
	var form struct {
		request
		Token string `json:"token"`
	}
	if err := json.NewDecoder(http.MaxBytesReader(w, r.Body, maxBody)).Decode(&form); err != nil || form.clean() != nil {
		return http.StatusBadRequest
	}
	if form.Token == "" {
		return http.StatusForbidden
	}

	score, err := captcha.verify(r.Context(), form.Token)
	if errors.Is(err, errRejected) {
		return http.StatusForbidden
	}
	if err != nil {
		slog.Error("request not checked", "err", err)
		return http.StatusServiceUnavailable
	}

	form.Score = score
	if err := queue.add(form.request); err != nil {
		slog.Error("request not saved", "err", err)
		return http.StatusServiceUnavailable
	}
	return http.StatusAccepted
}

// clientKey is the visitor's address as Caddy saw it: the last entry of X-Forwarded-For. An IPv6 visitor counts by /64.
func clientKey(r *http.Request) string {
	hops := strings.Split(r.Header.Get("X-Forwarded-For"), ",")
	addr, err := netip.ParseAddr(strings.TrimSpace(hops[len(hops)-1]))
	if err != nil {
		return r.RemoteAddr[:strings.LastIndex(r.RemoteAddr, ":")]
	}
	if addr = addr.Unmap(); addr.Is6() {
		p, _ := addr.Prefix(64)
		return p.String()
	}
	return addr.String()
}
