package main

import (
	"cmp"
	"context"
	"crypto/rand"
	"encoding/json"
	"errors"
	"fmt"
	"log/slog"
	"os"
	"path/filepath"
	"slices"
	"strings"
	"time"
)

const (
	maxPending = 1000
	retryMin   = time.Minute
	retryMax   = time.Hour
)

type sender interface {
	send(ctx context.Context, r request) error
}

// queue keeps every accepted request on disk until its mail has been handed over, so neither a mail failure nor a restart loses one.
type queue struct {
	dir    string
	out    sender
	wake   chan struct{}
	failed map[string]int // failures per file since the start; used by run only
}

func newQueue(dir string, out sender) (*queue, error) {
	if err := os.MkdirAll(dir, 0o700); err != nil {
		return nil, err
	}
	return &queue{dir: dir, out: out, wake: make(chan struct{}, 1), failed: map[string]int{}}, nil
}

// add returns once the request is safely on disk.
func (q *queue) add(r request) error {
	files, err := q.pending()
	if err != nil {
		return err
	}
	if len(files) >= maxPending {
		return errors.New("too many unsent requests")
	}
	r.Received = time.Now().UTC()
	r.ID = r.Received.Format("20060102-150405.000000") + "-" + rand.Text()[:8]
	data, err := json.Marshal(r)
	if err != nil {
		return err
	}
	if err := writeSynced(filepath.Join(q.dir, r.ID+".json"), data); err != nil {
		return err
	}
	slog.Info("request saved", "id", r.ID, "score", r.Score)
	select {
	case q.wake <- struct{}{}:
	default:
	}
	return nil
}

// status says in words how many requests still wait for their mail.
func (q *queue) status() string {
	files, err := q.pending()
	switch {
	case err != nil:
		return err.Error()
	case len(files) == 0:
		return "ok"
	default:
		return fmt.Sprintf("%d unsent, the oldest from %s", len(files), filepath.Base(files[0])[:len("20060102-150405")])
	}
}

// run sends what is waiting, at once for a new request and with growing pauses while the mail server refuses.
func (q *queue) run(ctx context.Context) {
	pause := retryMin
	for {
		wait := retryMax
		if err := q.flush(ctx); err != nil && ctx.Err() == nil {
			slog.Error("mail not sent, will retry", "err", err, "in", pause)
			wait, pause = pause, min(pause*2, retryMax)
		} else {
			pause = retryMin
		}
		select {
		case <-ctx.Done():
			return
		case <-q.wake:
		case <-time.After(wait):
		}
	}
}

// flush stops at the first failure. Files that failed before go last, so one bad request never holds up the others.
func (q *queue) flush(ctx context.Context) error {
	files, err := q.pending()
	if err != nil {
		return err
	}
	slices.SortStableFunc(files, func(a, b string) int { return cmp.Compare(q.failed[a], q.failed[b]) })
	for _, f := range files {
		if err := q.deliver(ctx, f); err != nil {
			q.failed[f]++
			return fmt.Errorf("%s: %w", filepath.Base(f), err)
		}
		delete(q.failed, f)
	}
	return nil
}

func (q *queue) deliver(ctx context.Context, file string) error {
	data, err := os.ReadFile(file)
	if err != nil {
		return err
	}
	var r request
	if err := json.Unmarshal(data, &r); err != nil {
		return err
	}
	if err := q.out.send(ctx, r); err != nil {
		return err
	}
	slog.Info("mail sent", "id", r.ID)
	return os.Remove(file)
}

// pending lists the waiting files, oldest first (the names start with the time).
func (q *queue) pending() ([]string, error) {
	entries, err := os.ReadDir(q.dir)
	if err != nil {
		return nil, err
	}
	var files []string
	for _, e := range entries {
		if strings.HasSuffix(e.Name(), ".json") {
			files = append(files, filepath.Join(q.dir, e.Name()))
		}
	}
	return files, nil
}

// writeSynced makes the file appear whole or not at all, also after a power cut.
func writeSynced(path string, data []byte) error {
	tmp := path + ".tmp"
	f, err := os.OpenFile(tmp, os.O_CREATE|os.O_EXCL|os.O_WRONLY, 0o600)
	if err != nil {
		return err
	}
	_, err = f.Write(data)
	if err = errors.Join(err, f.Sync(), f.Close()); err != nil {
		return errors.Join(err, os.Remove(tmp))
	}
	if err := os.Rename(tmp, path); err != nil {
		return err
	}
	dir, err := os.Open(filepath.Dir(path))
	if err != nil {
		return err
	}
	return errors.Join(dir.Sync(), dir.Close())
}
