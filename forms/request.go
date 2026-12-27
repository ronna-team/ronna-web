package main

import (
	"errors"
	"strings"
	"time"
	"unicode"
	"unicode/utf8"
)

// request is one filled-in form. Labels such as Service arrive in the language of the page.
type request struct {
	ID          string    `json:"id"`
	Received    time.Time `json:"received"`
	Name        string    `json:"name"`
	ContactType string    `json:"contactType"`
	Contact     string    `json:"contact"`
	Service     string    `json:"service"`
	Details     string    `json:"details"`
	Page        string    `json:"page"`
	Language    string    `json:"language"`
	Consent     bool      `json:"consent"` // the visitor ticked the consent box
	Score       float64   `json:"score"`
}

var errInvalid = errors.New("invalid request")

// clean refuses a request without consent, trims every field, keeps single-line fields on one line and checks lengths.
func (r *request) clean() error {
	if !r.Consent {
		return errInvalid
	}
	for _, f := range []struct {
		value    *string
		min, max int
	}{
		{&r.Name, 2, 100}, {&r.Contact, 3, 100}, {&r.ContactType, 0, 40},
		{&r.Service, 0, 120}, {&r.Page, 0, 120}, {&r.Language, 0, 10},
	} {
		*f.value = strings.Join(strings.FieldsFunc(*f.value, func(c rune) bool { return unicode.IsSpace(c) || unicode.IsControl(c) }), " ")
		if n := utf8.RuneCountInString(*f.value); n < f.min || n > f.max {
			return errInvalid
		}
	}
	r.Details = strings.TrimSpace(strings.Map(func(c rune) rune {
		if unicode.IsControl(c) && c != '\n' && c != '\t' {
			return -1
		}
		return c
	}, r.Details))
	if utf8.RuneCountInString(r.Details) > 3000 {
		return errInvalid
	}
	return nil
}
