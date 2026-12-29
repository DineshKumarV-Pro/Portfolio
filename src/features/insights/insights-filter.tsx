"use client";

import { useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import type { InsightTopic } from "@/data/pages/insights/insights-index-data";

const TOPIC_FILTER_EVENT = "topicfilter";
const PRESET_STYLE_ID = "ix-preset";

function subscribeHash(callback: () => void) {
  window.addEventListener("hashchange", callback);
  window.addEventListener(TOPIC_FILTER_EVENT, callback);
  return () => {
    window.removeEventListener("hashchange", callback);
    window.removeEventListener(TOPIC_FILTER_EVENT, callback);
  };
}

const getHashSnapshot = () => window.location.hash.slice(1);
const getServerSnapshot = () => "";

function matchesTopic(el: HTMLElement, activeSlug: string): boolean {
  if (activeSlug === "all") return true;
  return (el.dataset.topics ?? "").split(" ").includes(activeSlug);
}

export interface InsightsFilterProps {
  topics: readonly InsightTopic[];
  total: number;
  allLabel: string;
  ariaLabel: string;
}

/**
 * Hash-synced topic filter bar reconstructed faithfully from module 14302
 * in reference-evidence/05-JAVASCRIPT/bundles/d3a64e650eefc9c7-22tvpu2qu22t8.js.
 */
export function InsightsFilter({
  topics,
  total,
  allLabel,
  ariaLabel,
}: InsightsFilterProps) {
  const [statusMessage, setStatusMessage] = useState("");
  const navRef = useRef<HTMLElement>(null);

  const hashSlug = useSyncExternalStore(
    subscribeHash,
    getHashSnapshot,
    getServerSnapshot,
  );
  const activeSlug = topics.some((t) => t.slug === hashSlug) ? hashSlug : "all";

  useLayoutEffect(() => {
    const scope = navRef.current?.closest(".ix");
    if (!scope) return;

    const currentHash = getHashSnapshot();
    const resolved = topics.some((t) => t.slug === currentHash)
      ? currentHash
      : "all";

    let visibleCount = 0;
    for (const card of scope.querySelectorAll<HTMLElement>("[data-topics]")) {
      const visible = matchesTopic(card, resolved);
      card.hidden = !visible;
      if (visible) visibleCount++;
    }

    const emptyEl = scope.querySelector<HTMLElement>(".ix-empty");
    if (emptyEl) {
      emptyEl.hidden = visibleCount > 0;
      emptyEl.setAttribute("aria-hidden", visibleCount > 0 ? "true" : "false");
    }

    document.getElementById(PRESET_STYLE_ID)?.remove();
  }, [activeSlug, topics]);

  const selectTopic = (slug: string, label: string, count: number) => {
    const { pathname, search } = window.location;
    const nextHash = slug === "all" ? "" : `#${slug}`;
    window.history.replaceState(window.history.state, "", pathname + search + nextHash);
    window.dispatchEvent(new Event(TOPIC_FILTER_EVENT));
    setStatusMessage(
      slug === "all"
        ? `Showing all ${count} articles.`
        : `Showing ${count} articles in ${label}.`,
    );
  };

  const tabs = [
    { slug: "all", label: allLabel, count: total },
    ...topics.map((topic) => ({
      slug: topic.slug,
      label: topic.name,
      count: topic.count,
    })),
  ];

  const presetScript = `(function(){var h=location.hash.slice(1);if(${JSON.stringify(
    topics.map((t) => t.slug),
  )}.indexOf(h)<0)return;var s=document.createElement('style');s.id='${PRESET_STYLE_ID}';s.textContent='.ix2-card:not([data-topics~="'+h+'"]){display:none}';document.head.appendChild(s)})()`;

  return (
    <nav
      ref={navRef}
      className="ix-filter ix-pg"
      aria-label={ariaLabel}
      data-pg="true"
    >
      <script dangerouslySetInnerHTML={{ __html: presetScript }} />
      <span className="ix-filter__rule" data-pr="rule" aria-hidden="true" />
      <div className="ix-filter__row">
        {tabs.map((tab) => {
          const isSelected = tab.slug === activeSlug;
          return (
            <a
              key={tab.slug}
              className="ix-filter__a"
              href={tab.slug === "all" ? "#" : `#${tab.slug}`}
              data-no-ptx="true"
              role="button"
              aria-pressed={isSelected}
              onClick={(event) => {
                event.preventDefault();
                selectTopic(tab.slug, tab.label, tab.count);
              }}
              onKeyDown={(event) => {
                if (event.key === " ") {
                  event.preventDefault();
                  selectTopic(tab.slug, tab.label, tab.count);
                }
              }}
            >
              <span className="mask">
                <span className="up">
                  {tab.label}
                  <sup>({tab.count})</sup>
                </span>
              </span>
            </a>
          );
        })}
      </div>
      <p className="sr-only" role="status" aria-live="polite">
        {statusMessage}
      </p>
    </nav>
  );
}
