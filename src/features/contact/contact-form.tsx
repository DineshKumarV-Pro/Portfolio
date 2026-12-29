"use client";

import Link from "next/link";
import { type FormEvent, useEffect, useId, useRef, useState } from "react";
import { ContactBriefTicket } from "./contact-brief-ticket";
import {
  BUDGET_OPTIONS,
  CONTACT_COPY,
  CONTACT_EMAIL,
  CONTACT_FIELD_ORDER,
  CONTACT_LIMITS,
  type ContactErrors,
  type ContactFieldName,
  type ContactFormValues,
  INITIAL_CONTACT_VALUES,
  PROJECT_TYPES,
  SOURCE_OPTIONS,
  TIMELINE_OPTIONS,
} from "@/data/pages/contact/contact-data";
import {
  getContactErrorMessage,
  validateContactForm,
} from "@/schemas/contact";

type StatusKind = "invalid" | "unavailable" | null;

function ChipGroup({
  name,
  label,
  options,
  value,
  error,
  optional = false,
  note,
  onChange,
}: {
  name: ContactFieldName;
  label: string;
  options: readonly string[];
  value: string;
  error?: ContactErrors[ContactFieldName];
  optional?: boolean;
  note?: string;
  onChange: (next: string) => void;
}) {
  const id = `ct-${name}`;
  const describedBy =
    [note && `${id}-note`, error && `${id}-err`].filter(Boolean).join(" ") ||
    undefined;

  return (
    <div
      className={error ? "ct-field ct-chips is-invalid" : "ct-field ct-chips"}
      role="radiogroup"
      aria-labelledby={`${id}-label`}
      aria-describedby={describedBy}
      aria-required={!optional || undefined}
      data-pr="el"
    >
      <p className="ct-field__label" id={`${id}-label`}>
        {label}
        {optional ? (
          <span className="ct-field__opt"> ({CONTACT_COPY.optional})</span>
        ) : null}
      </p>
      {note ? (
        <p className="ct-field__hint ct-chips__note" id={`${id}-note`}>
          {note}
        </p>
      ) : null}
      <div className="ct-chips__row">
        {options.map((option, index) => (
          <label className="ct-chip" key={option}>
            <input
              type="radio"
              id={index === 0 ? id : undefined}
              name={name}
              value={option}
              checked={value === option}
              onChange={() => onChange(option)}
              onClick={() => {
                if (optional && value === option) onChange("");
              }}
              onKeyDown={(e) => {
                if (
                  optional &&
                  value === option &&
                  (e.key === "Backspace" || e.key === "Delete")
                ) {
                  e.preventDefault();
                  onChange("");
                }
              }}
            />
            <span className="ct-chip__in">
              <span className="ct-chip__t">{option}</span>
            </span>
          </label>
        ))}
      </div>
      {error ? (
        <p className="ct-field__err" id={`${id}-err`}>
          {getContactErrorMessage(error, true)}
        </p>
      ) : null}
    </div>
  );
}

export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(
    INITIAL_CONTACT_VALUES,
  );
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<StatusKind>(null);
  const statusId = useId();
  const statusRef = useRef<HTMLDivElement | null>(null);
  const shouldFocusStatus = useRef(false);

  useEffect(() => {
    if (status && shouldFocusStatus.current) {
      shouldFocusStatus.current = false;
      statusRef.current?.scrollIntoView({ block: "center" });
      statusRef.current?.focus({ preventScroll: true });
    }
  }, [status]);

  const updateField = (field: ContactFieldName, nextValue: string) => {
    const nextValues = { ...values, [field]: nextValue };
    setValues(nextValues);

    if (!errors[field]) return;
    const nextErrors = { ...errors };
    const fieldErr = validateContactForm(nextValues)[field];
    if (fieldErr) {
      nextErrors[field] = fieldErr;
    } else {
      delete nextErrors[field];
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setStatus((prev) => (prev === "invalid" ? null : prev));
    }
  };

  const focusFirstInvalid = (nextErrors: ContactErrors): boolean => {
    const first = CONTACT_FIELD_ORDER.find((field) => nextErrors[field]);
    if (first) {
      document.getElementById(`ct-${first}`)?.focus();
      return true;
    }
    return false;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateContactForm(values);
    setErrors(nextErrors);

    if (focusFirstInvalid(nextErrors)) {
      setStatus("invalid");
      return;
    }

    // No /api/contact backend exists in this repository yet.
    // Surface the evidenced unavailable state honestly without faking submission.
    shouldFocusStatus.current = true;
    setStatus("unavailable");
  };

  const aboutRemaining = CONTACT_LIMITS.aboutMin - values.about.trim().length;

  return (
    <form
      className="ct-form"
      method="post"
      noValidate
      onSubmit={handleSubmit}
      aria-describedby={status ? statusId : undefined}
    >
      <noscript>
        <style>{".ct-step, .ct-brief { display: none; }"}</style>
        <p className="ct-noscript">
          {CONTACT_COPY.noscript}{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
      </noscript>

      <div className="ct-hp" aria-hidden="true">
        <label>
          {CONTACT_COPY.honeypot}
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            name="website"
            defaultValue=""
          />
        </label>
      </div>

      {/* Step 1: About you */}
      <fieldset className="ct-step" data-pg="true">
        <legend className="sr-only">{CONTACT_COPY.steps.you}</legend>
        <div className="ct-step__fields">
          <div className="ct-pair">
            <div
              className={errors.name ? "ct-field is-invalid" : "ct-field"}
              data-pr="el"
            >
              <label className="ct-field__label" htmlFor="ct-name">
                {CONTACT_COPY.name}
              </label>
              <input
                id="ct-name"
                className="ct-input"
                name="name"
                autoComplete="name"
                autoCapitalize="words"
                required
                maxLength={CONTACT_LIMITS.nameMax}
                value={values.name}
                onChange={(e) => updateField("name", e.target.value)}
                aria-invalid={Boolean(errors.name) || undefined}
                aria-describedby={errors.name ? "ct-name-err" : undefined}
              />
              <span className="ct-field__line" aria-hidden="true" />
              <div className="ct-field__foot">
                {errors.name ? (
                  <p className="ct-field__err" id="ct-name-err">
                    {getContactErrorMessage(errors.name, false)}
                  </p>
                ) : null}
              </div>
            </div>

            <div
              className={errors.email ? "ct-field is-invalid" : "ct-field"}
              data-pr="el"
            >
              <label className="ct-field__label" htmlFor="ct-email">
                {CONTACT_COPY.email}
              </label>
              <input
                id="ct-email"
                className="ct-input"
                type="email"
                inputMode="email"
                name="email"
                autoComplete="email"
                required
                maxLength={CONTACT_LIMITS.emailMax}
                value={values.email}
                onChange={(e) => updateField("email", e.target.value)}
                aria-invalid={Boolean(errors.email) || undefined}
                aria-describedby={errors.email ? "ct-email-err" : undefined}
              />
              <span className="ct-field__line" aria-hidden="true" />
              <div className="ct-field__foot">
                {errors.email ? (
                  <p className="ct-field__err" id="ct-email-err">
                    {getContactErrorMessage(errors.email, false)}
                  </p>
                ) : null}
              </div>
            </div>
          </div>

          <div
            className={errors.company ? "ct-field is-invalid" : "ct-field"}
            data-pr="el"
          >
            <label className="ct-field__label" htmlFor="ct-company">
              {CONTACT_COPY.company}
              <span className="ct-field__opt">
                {" "}
                ({CONTACT_COPY.optional})
              </span>
            </label>
            <input
              id="ct-company"
              className="ct-input"
              name="company"
              autoComplete="organization"
              maxLength={CONTACT_LIMITS.companyMax}
              value={values.company}
              onChange={(e) => updateField("company", e.target.value)}
              aria-invalid={Boolean(errors.company) || undefined}
              aria-describedby={errors.company ? "ct-company-err" : undefined}
            />
            <span className="ct-field__line" aria-hidden="true" />
            <div className="ct-field__foot">
              {errors.company ? (
                <p className="ct-field__err" id="ct-company-err">
                  {getContactErrorMessage(errors.company, false)}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </fieldset>

      {/* Step 2: The project */}
      <fieldset className="ct-step" data-pg="true">
        <legend className="sr-only">{CONTACT_COPY.steps.project}</legend>
        <div className="ct-step__fields">
          <ChipGroup
            name="type"
            label={CONTACT_COPY.type}
            options={PROJECT_TYPES}
            value={values.type}
            error={errors.type}
            optional
            onChange={(next) => updateField("type", next)}
          />

          <div
            className={errors.about ? "ct-field is-invalid" : "ct-field"}
            data-pr="el"
          >
            <label className="ct-field__label" htmlFor="ct-about">
              {CONTACT_COPY.about}
            </label>
            <textarea
              id="ct-about"
              className="ct-input ct-area"
              name="about"
              rows={2}
              required
              minLength={CONTACT_LIMITS.aboutMin}
              maxLength={CONTACT_LIMITS.aboutMax}
              value={values.about}
              onChange={(e) => updateField("about", e.target.value)}
              aria-invalid={Boolean(errors.about) || undefined}
              aria-describedby={
                errors.about ? "ct-about-err" : "ct-about-hint"
              }
            />
            <span className="ct-field__line" aria-hidden="true" />
            <div className="ct-field__foot">
              {errors.about ? (
                <p className="ct-field__err" id="ct-about-err">
                  {getContactErrorMessage(errors.about, false)}
                </p>
              ) : (
                <p className="ct-field__hint" id="ct-about-hint">
                  {CONTACT_COPY.aboutHint}
                </p>
              )}
              <span className="ct-field__count" aria-live="polite">
                {values.about !== "" ? (
                  aboutRemaining > 0 ? (
                    <span aria-hidden="true">
                      {(aboutRemaining === 1
                        ? CONTACT_COPY.moreOne
                        : CONTACT_COPY.moreOther
                      ).replace("{n}", String(aboutRemaining))}
                    </span>
                  ) : (
                    <span className="sr-only">{CONTACT_COPY.enough}</span>
                  )
                ) : null}
              </span>
            </div>
          </div>

          <div
            className={errors.success ? "ct-field is-invalid" : "ct-field"}
            data-pr="el"
          >
            <label className="ct-field__label" htmlFor="ct-success">
              {CONTACT_COPY.success}
              <span className="ct-field__opt">
                {" "}
                ({CONTACT_COPY.optional})
              </span>
            </label>
            <textarea
              id="ct-success"
              className="ct-input ct-area"
              name="success"
              rows={2}
              maxLength={CONTACT_LIMITS.successMax}
              value={values.success}
              onChange={(e) => updateField("success", e.target.value)}
              aria-invalid={Boolean(errors.success) || undefined}
              aria-describedby={
                errors.success ? "ct-success-err" : "ct-success-hint"
              }
            />
            <span className="ct-field__line" aria-hidden="true" />
            <div className="ct-field__foot">
              {errors.success ? (
                <p className="ct-field__err" id="ct-success-err">
                  {getContactErrorMessage(errors.success, false)}
                </p>
              ) : (
                <p className="ct-field__hint" id="ct-success-hint">
                  {CONTACT_COPY.successHint}
                </p>
              )}
            </div>
          </div>
        </div>
      </fieldset>

      {/* Step 3: Budget and timing */}
      <fieldset className="ct-step" data-pg="true">
        <legend className="sr-only">{CONTACT_COPY.steps.budget}</legend>
        <div className="ct-step__fields">
          <ChipGroup
            name="budget"
            label={CONTACT_COPY.budget}
            note={CONTACT_COPY.budgetNote}
            options={BUDGET_OPTIONS}
            value={values.budget}
            error={errors.budget}
            onChange={(next) => updateField("budget", next)}
          />
          <ChipGroup
            name="timeline"
            label={CONTACT_COPY.timeline}
            options={TIMELINE_OPTIONS}
            value={values.timeline}
            error={errors.timeline}
            optional
            onChange={(next) => updateField("timeline", next)}
          />
        </div>
      </fieldset>

      {/* Sticky Brief Ticket Sidebar */}
      <ContactBriefTicket values={values} />

      {/* Step 4: Send */}
      <fieldset className="ct-step" data-pg="true">
        <legend className="sr-only">{CONTACT_COPY.steps.send}</legend>
        <div className="ct-step__fields">
          <ChipGroup
            name="source"
            label={CONTACT_COPY.source}
            options={SOURCE_OPTIONS}
            value={values.source}
            error={errors.source}
            optional
            onChange={(next) => updateField("source", next)}
          />

          <div className="ct-send" data-pr="el">
            <button type="submit" className="ct-submit" aria-busy="false">
              <span className="ct-submit__fill" aria-hidden="true" />
              <span className="ct-submit__t">{CONTACT_COPY.send}</span>
              <svg
                className="ct-submit__arr"
                viewBox="0 0 16 16"
                aria-hidden="true"
              >
                <path d="M2 8h11M9 4l4 4-4 4" />
              </svg>
            </button>
            <p className="ct-privacy">
              {CONTACT_COPY.privacy}{" "}
              <Link className="f-u" href="/privacy">
                {CONTACT_COPY.privacyLink}
              </Link>
              .
            </p>
          </div>

          <div
            className="ct-status"
            id={statusId}
            role="alert"
            tabIndex={-1}
            ref={statusRef}
          >
            {status === "invalid" ? (
              <p>{CONTACT_COPY.failure.invalid}</p>
            ) : status === "unavailable" ? (
              <p>
                {CONTACT_COPY.failure.unavailable} {CONTACT_COPY.orMail}{" "}
                <a className="f-u" href={`mailto:${CONTACT_EMAIL}`}>
                  {CONTACT_EMAIL}
                </a>
              </p>
            ) : null}
          </div>
        </div>
      </fieldset>
    </form>
  );
}
