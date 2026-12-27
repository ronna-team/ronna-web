package main

import (
	"sync"
	"time"
)

// limiter counts tries per key and forgets all of them when the window ends.
type limiter struct {
	max    int
	window time.Duration

	mu    sync.Mutex
	tries map[string]int
	ends  time.Time
}

func (l *limiter) allow(key string, now time.Time) bool {
	l.mu.Lock()
	defer l.mu.Unlock()
	if !now.Before(l.ends) {
		l.tries, l.ends = map[string]int{}, now.Add(l.window)
	}
	l.tries[key]++
	return l.tries[key] <= l.max
}
