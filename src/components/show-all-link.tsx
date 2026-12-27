"use client";

import type { MouseEvent } from "react";

interface ShowAllLinkProps {
  label: string;
  href: string;
  className?: string;
  external?: boolean;
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
}

export function ShowAllLink({
  label,
  href,
  className = "",
  external = false,
  onClick,
}: ShowAllLinkProps) {
  return (
    <a
      className={`f-showall ${className}`.trim()}
      href={href}
      onClick={onClick}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span className="f-roll">
        <span className="f-roll__in">
          <span className="f-roll__t">{label}</span>
          <span className="f-roll__t f-roll__t--b" aria-hidden="true">
            {label}
          </span>
        </span>
      </span>
      <span className="f-showall__arrs" aria-hidden="true">
        <svg className="f-showall__arr" viewBox="0 0 16 16">
          <path d="M2 8h11M9 4l4 4-4 4" />
        </svg>
        <svg
          className="f-showall__arr f-showall__arr--b"
          viewBox="0 0 16 16"
        >
          <path d="M2 8h11M9 4l4 4-4 4" />
        </svg>
      </span>
    </a>
  );
}
