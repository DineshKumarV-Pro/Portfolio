import {
  CONTACT_COPY,
  CONTACT_LIMITS,
  type ContactErrorCode,
  type ContactErrors,
  type ContactFieldName,
  type ContactFormValues,
} from "@/data/pages/contact/contact-data";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function checkLength(
  value: string,
  min: number,
  max: number,
  required: boolean,
): ContactErrorCode | undefined {
  if (!value) return required ? "required" : undefined;
  if (value.length < min) return "short";
  if (value.length > max) return "long";
  return undefined;
}

export function validateContactForm(values: ContactFormValues): ContactErrors {
  const errors: ContactErrors = {};
  const set = (field: ContactFieldName, err?: ContactErrorCode) => {
    if (err) errors[field] = err;
  };

  set(
    "name",
    checkLength(
      values.name,
      CONTACT_LIMITS.nameMin,
      CONTACT_LIMITS.nameMax,
      true,
    ),
  );
  set(
    "email",
    values.email
      ? values.email.length > CONTACT_LIMITS.emailMax ||
        !EMAIL_RE.test(values.email)
        ? "email"
        : undefined
      : "required",
  );
  set("company", checkLength(values.company, 0, CONTACT_LIMITS.companyMax, false));
  set("type", checkLength(values.type, 0, CONTACT_LIMITS.chipMax, false));
  set(
    "about",
    checkLength(
      values.about,
      CONTACT_LIMITS.aboutMin,
      CONTACT_LIMITS.aboutMax,
      true,
    ),
  );
  set("success", checkLength(values.success, 0, CONTACT_LIMITS.successMax, false));
  set("budget", checkLength(values.budget, 0, CONTACT_LIMITS.chipMax, true));
  set("timeline", checkLength(values.timeline, 0, CONTACT_LIMITS.chipMax, false));
  set("source", checkLength(values.source, 0, CONTACT_LIMITS.chipMax, false));

  return errors;
}

export function getContactErrorMessage(
  code: ContactErrorCode,
  isChoice: boolean,
): string {
  if (isChoice && code === "required") return CONTACT_COPY.errors.pick;
  return CONTACT_COPY.errors[code];
}

export function computeBriefProgress(values: ContactFormValues): number {
  const ratio = (text: string, target: number) =>
    Math.min(1, text.trim().length / target);

  const emailScore =
    values.email && !validateContactForm(values).email
      ? 1
      : Math.min(0.5, values.email.length / 12);

  const requiredPart =
    ((ratio(values.name, CONTACT_LIMITS.nameMin) +
      emailScore +
      ratio(values.about, CONTACT_LIMITS.aboutMin) +
      Number(Boolean(values.budget))) /
      4) *
    0.85;

  const optionalPart =
    (([values.company, values.type, values.timeline, values.source].filter(
      (v) => v.trim().length > 0,
    ).length +
      ratio(values.success, 20)) /
      5) *
    0.15;

  return requiredPart + optionalPart;
}
