"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type BaseProps = {
  children: React.ReactNode;
  className?: string;
};

type InteractiveHoverButtonAsButton = BaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & {
    href?: undefined;
  };

type InteractiveHoverButtonAsLink = BaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps> & {
    href: string;
  };

export type InteractiveHoverButtonProps =
  | InteractiveHoverButtonAsButton
  | InteractiveHoverButtonAsLink;

export function InteractiveHoverButton({
  children,
  className,
  href,
  ...props
}: InteractiveHoverButtonProps) {
  const sharedClassName = cn(
    "group relative inline-flex h-11 w-auto cursor-pointer items-center justify-center overflow-hidden rounded-full border border-white/22 bg-black/50 px-6 text-center text-[14px] font-medium leading-none tracking-[-0.01em] whitespace-nowrap text-white select-none backdrop-blur-md",
    "transition-[border-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
    "hover:-translate-y-px hover:border-white/60 active:translate-y-0 active:scale-[0.98]",
    "focus-visible:border-white/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
    "motion-reduce:transition-none motion-reduce:hover:translate-y-0",
    className
  );

  const innerContent = (
    <>
      <span className="flex items-center justify-center gap-2">
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 shrink-0 rounded-full bg-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[140] group-focus-visible:scale-[140] motion-reduce:transition-none"
        />
        <span className="inline-block transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-10 group-hover:opacity-0 group-focus-visible:translate-x-10 group-focus-visible:opacity-0 motion-reduce:transition-none">
          {children}
        </span>
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 flex translate-x-10 items-center justify-center gap-1.5 text-black opacity-0 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 motion-reduce:transition-none"
      >
        <span>{children}</span>
        <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
      </span>
    </>
  );

  if (typeof href === "string") {
    return (
      <Link
        href={href}
        className={sharedClassName}
        {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {innerContent}
      </Link>
    );
  }

  return (
    <button
      type="button"
      className={sharedClassName}
      {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {innerContent}
    </button>
  );
}
