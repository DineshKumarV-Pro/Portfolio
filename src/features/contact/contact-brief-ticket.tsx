"use client";

import type { CSSProperties } from "react";
import {
  CONTACT_COPY,
  type ContactFormValues,
} from "@/data/pages/contact/contact-data";
import { computeBriefProgress } from "@/schemas/contact";

interface ContactBriefTicketProps {
  values: ContactFormValues;
}

function stripTrailingPunct(value: string): string {
  return value.trim().replace(/[.!?…]+$/, "");
}

function truncateExcerpt(value: string, maxLen: number): string {
  const trimmed = value.trim();
  if (trimmed.length <= maxLen) return trimmed;
  return `${trimmed.slice(0, maxLen).replace(/[\s.,;:!?…–—-]+$/, "").trimEnd()}…`;
}

function TicketValue({
  value,
  choice = false,
}: {
  value: string;
  choice?: boolean;
}) {
  if (!value) {
    return (
      <span className="ct-brief__blank">{CONTACT_COPY.brief.blank}</span>
    );
  }
  return (
    <span className="ct-brief__embers" key={choice ? value : undefined}>
      {[...value].map((char, index) => (
        <span key={index}>{char}</span>
      ))}
    </span>
  );
}

export function ContactBriefTicket({ values }: ContactBriefTicketProps) {
  const progress = computeBriefProgress(values);
  const percent = Math.round(progress * 100);
  const brief = CONTACT_COPY.brief;

  const topRows = [
    { label: brief.name, value: stripTrailingPunct(values.name), choice: false },
    { label: brief.email, value: values.email.trim(), choice: false },
    {
      label: brief.company,
      value: stripTrailingPunct(values.company),
      choice: false,
    },
    { label: brief.type, value: values.type, choice: true },
  ];

  const excerptRows = [
    { label: brief.about, value: values.about, maxLen: 90 },
    { label: brief.success, value: values.success, maxLen: 80 },
  ].filter((row) => row.value.trim().length > 0);

  const bottomRows = [
    { label: brief.budget, value: values.budget, choice: true },
    { label: brief.timing, value: values.timeline, choice: true },
    { label: brief.source, value: values.source, choice: true },
  ];

  return (
    <aside
      className="ct-brief"
      aria-hidden="true"
      data-pg="true"
      data-pr="fig"
      style={{ "--p": progress.toFixed(3) } as CSSProperties}
    >
      <div className="ct-ticket">
        <p className="ct-ticket__head">
          <span>{brief.label}</span>
          <span>{percent === 100 ? brief.ready : brief.draft}</span>
        </p>

        <dl className="ct-ticket__rows">
          {topRows.map((row) => (
            <div key={row.label}>
              <dt>{row.label}</dt>
              <dd>
                <TicketValue value={row.value} choice={row.choice} />
              </dd>
            </div>
          ))}
        </dl>

        {excerptRows.map((row) => (
          <p className="ct-ticket__p" key={row.label}>
            <span>{row.label}</span>
            <TicketValue value={truncateExcerpt(row.value, row.maxLen)} />
          </p>
        ))}

        <dl className="ct-ticket__rows">
          {bottomRows.map((row) => (
            <div key={row.label}>
              <dt>{row.label}</dt>
              <dd>
                <TicketValue value={row.value} choice={row.choice} />
              </dd>
            </div>
          ))}
        </dl>

        <p className="ct-ticket__total">
          <span>{brief.written}</span>
          <span className="ct-ticket__pct">{percent}%</span>
        </p>
      </div>
    </aside>
  );
}
