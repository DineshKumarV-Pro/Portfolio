"use client";

import { CONSENT_OPEN_EVENT } from "@/data/constants/consent";

interface CookieSettingsTriggerProps {
  label: string;
}

/**
 * Triggers the single shared CookieSettingsButton dialog in the footer
 * via the `consent:open` custom event (matching original bundle module 76677).
 */
export function CookieSettingsTrigger({ label }: CookieSettingsTriggerProps) {
  return (
    <button
      type="button"
      className="dc-btn"
      onClick={(event) => {
        window.dispatchEvent(
          new CustomEvent(CONSENT_OPEN_EVENT, { detail: event.currentTarget }),
        );
      }}
    >
      {label}
    </button>
  );
}
