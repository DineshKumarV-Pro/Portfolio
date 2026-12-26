"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronDown,
  Menu,
  Search,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  PRIMARY_NAV_ITEMS,
  SEARCH_INDEX,
  SOCIAL_MENU_LINKS,
  type NavMenuItem,
} from "@/data/navigation";
import { BrandMark } from "./BrandMark";

const HEADER_EASE = [0.22, 1, 0.36, 1] as const;
const DRAWER_CLIP_EASE = [0.33, 1, 0.68, 1] as const;

export function OpenAIHeader() {
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLinksOpen, setIsLinksOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [mobileSubmenuId, setMobileSubmenuId] = useState<string | null>(null);

  const headerRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const linksDropdownRef = useRef<HTMLDivElement>(null);

  const activeMenu: NavMenuItem | undefined = useMemo(
    () => PRIMARY_NAV_ITEMS.find((item) => item.id === activeMenuId && item.columns),
    [activeMenuId]
  );

  const mobileSubmenu: NavMenuItem | undefined = useMemo(
    () => PRIMARY_NAV_ITEMS.find((item) => item.id === mobileSubmenuId && item.columns),
    [mobileSubmenuId]
  );

  const filteredResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return SEARCH_INDEX.slice(0, 8);
    return SEARCH_INDEX.filter(
      (entry) =>
        entry.title.toLowerCase().includes(q) ||
        entry.category.toLowerCase().includes(q)
    ).slice(0, 10);
  }, [searchQuery]);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openMenu = (id: string) => {
    clearCloseTimer();
    setIsSearchOpen(false);
    setIsLinksOpen(false);
    setActiveMenuId(id);
  };

  const scheduleCloseMenu = () => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setActiveMenuId(null);
    }, 120);
  };

  const closeAllOverlays = useCallback(() => {
    clearCloseTimer();
    setActiveMenuId(null);
    setIsSearchOpen(false);
    setIsLinksOpen(false);
  }, []);

  // Focus search input when overlay opens
  useEffect(() => {
    if (isSearchOpen) {
      const id = requestAnimationFrame(() => searchInputRef.current?.focus());
      return () => cancelAnimationFrame(id);
    }
  }, [isSearchOpen]);

  // Global Escape key handler & click outside for Links dropdown
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeAllOverlays();
        setIsMobileOpen(false);
        setMobileSubmenuId(null);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (
        isLinksOpen &&
        linksDropdownRef.current &&
        !linksDropdownRef.current.contains(e.target as Node)
      ) {
        setIsLinksOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("mousedown", handleClickOutside);
      clearCloseTimer();
    };
  }, [isLinksOpen, closeAllOverlays]);

  // Lock body scroll while mobile drawer is open
  useEffect(() => {
    if (isMobileOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [isMobileOpen]);

  const hasDesktopBackdrop = Boolean(activeMenu) || isSearchOpen;

  return (
    <header>
      <div
        ref={headerRef}
        onMouseLeave={() => {
          if (activeMenuId) scheduleCloseMenu();
        }}
        className="fixed inset-x-0 top-0 z-50 h-16 bg-black text-white transition-[background-color] duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none"
      >
        {/* Accessible Skip Link */}
        <a
          href="#main"
          className="pointer-events-none fixed left-8 top-16 z-60 flex min-h-8 items-center justify-center rounded-[40px] bg-white/[0.12] px-4 py-2 text-[13px] font-medium leading-none text-white opacity-0 transition-opacity duration-200 focus:pointer-events-auto focus:opacity-100 focus:outline-2 focus:outline-offset-2 focus:outline-white"
        >
          Skip to main content
        </a>

        {/* Primary 64px Header Bar */}
        <div className="relative z-20 mx-auto flex h-16 w-full items-center px-6 md:px-8">
          {/* Left: Brand Wordmark */}
          <Link
            href="/"
            aria-label="Dinesh Home"
            onClick={() => {
              closeAllOverlays();
              setIsMobileOpen(false);
              setMobileSubmenuId(null);
            }}
            className="flex h-full shrink-0 items-center py-5 text-white transition-opacity duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <BrandMark />
          </Link>

          {/* Left-Aligned Desktop Main Navigation */}
          <nav
            aria-label="Main Navigation"
            className="ml-5 hidden h-full min-w-0 items-center lg:flex lg:ml-8 lg:[mask-image:linear-gradient(to_right,black,black_calc(100%-1.5rem),transparent_calc(100%-1rem))] xl:ml-9"
          >
            <ul className="flex h-full items-baseline gap-0">
              {PRIMARY_NAV_ITEMS.map((item) => {
                const hasMenu = Boolean(item.columns?.length);
                const isActive = activeMenuId === item.id;
                const isDimmed = activeMenuId !== null && !isActive;

                const triggerClassName = cn(
                  "relative inline-flex h-full items-center whitespace-nowrap px-3.5 text-[14px] font-medium leading-none tracking-[-0.01em] transition-colors duration-100 ease-linear motion-reduce:transition-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white",
                  isDimmed ? "text-white/55 hover:text-white" : "text-white"
                );

                return (
                  <li
                    key={item.id}
                    className="relative flex h-full items-center"
                    onMouseEnter={() => {
                      if (hasMenu) {
                        openMenu(item.id);
                      } else {
                        scheduleCloseMenu();
                      }
                    }}
                  >
                    {item.href ? (
                      <Link
                        href={item.href}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noopener noreferrer" : undefined}
                        onClick={() => closeAllOverlays()}
                        className={triggerClassName}
                      >
                        {item.label}
                        {item.external && (
                          <span className="sr-only"> (opens in a new window)</span>
                        )}
                      </Link>
                    ) : (
                      <button
                        type="button"
                        aria-expanded={isActive}
                        aria-haspopup={hasMenu ? "true" : undefined}
                        onClick={() => {
                          if (isActive) {
                            setActiveMenuId(null);
                          } else {
                            openMenu(item.id);
                          }
                        }}
                        className={cn(triggerClassName, "cursor-pointer")}
                      >
                        {item.label}
                      </button>
                    )}

                    {/* Keyboard-accessible submenu toggle for hybrid link+dropdown items */}
                    {hasMenu && item.href && (
                      <button
                        type="button"
                        aria-label={`${item.label} menu`}
                        aria-expanded={isActive}
                        onClick={() => {
                          if (isActive) {
                            setActiveMenuId(null);
                          } else {
                            openMenu(item.id);
                          }
                        }}
                        className="sr-only focus:not-sr-only focus:absolute focus:right-0 focus:top-1/2 focus:-translate-y-1/2 focus:rounded focus:bg-white/15 focus:p-1 focus:text-white"
                      >
                        <ChevronDown className="h-3 w-3" />
                      </button>
                    )}
                  </li>
                );
              })}

              {/* Search Icon Trigger (immediately after Journal, inside left cluster) */}
              <li className="flex h-full items-center pl-2 pr-4">
                <button
                  type="button"
                  aria-label={isSearchOpen ? "Close Search" : "Open Search"}
                  aria-expanded={isSearchOpen}
                  onClick={() => {
                    clearCloseTimer();
                    setActiveMenuId(null);
                    setIsLinksOpen(false);
                    setIsSearchOpen((prev) => !prev);
                  }}
                  className={cn(
                    "flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-colors duration-200 ease-linear focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
                    isSearchOpen
                      ? "bg-white/[0.12] text-white"
                      : "text-white/60 hover:text-white"
                  )}
                >
                  {isSearchOpen ? (
                    <X className="h-4 w-4" strokeWidth={1.75} />
                  ) : (
                    <Search className="h-4 w-4" strokeWidth={1.75} />
                  )}
                </button>
              </li>
            </ul>
          </nav>

          {/* Right Cluster: Auth/Links Dropdown + Secondary Pill + Primary Pill (Desktop) */}
          <div className="ml-auto hidden items-center gap-2 lg:flex">
            {/* Links Dropdown (mirrors OpenAI "Log in ⌄") */}
            <div ref={linksDropdownRef} className="relative">
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={isLinksOpen}
                onClick={() => {
                  clearCloseTimer();
                  setActiveMenuId(null);
                  setIsSearchOpen(false);
                  setIsLinksOpen((prev) => !prev);
                }}
                className="flex h-9 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-[4px] px-3.5 text-[14px] font-medium leading-none text-white transition-colors duration-200 ease-linear hover:text-white/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Links</span>
                <ChevronDown
                  className={cn(
                    "h-3 w-3 text-white/80 transition-transform duration-150",
                    isLinksOpen && "rotate-180"
                  )}
                  strokeWidth={2}
                />
              </button>

              <AnimatePresence>
                {isLinksOpen && (
                  <motion.div
                    role="menu"
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.14, ease: HEADER_EASE }}
                    className="absolute right-0 top-[calc(100%+10px)] w-48 rounded-xl border border-white/10 bg-[#0a0a0a] p-1.5 shadow-2xl"
                  >
                    {SOCIAL_MENU_LINKS.map((link) => (
                      <a
                        key={link.label}
                        role="menuitem"
                        href={link.href}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noopener noreferrer" : undefined}
                        onClick={() => setIsLinksOpen(false)}
                        className="flex items-center justify-between rounded-lg px-3 py-2 text-[13px] font-medium text-white transition-colors duration-100 hover:bg-white/[0.08]"
                      >
                        <span>{link.label}</span>
                        {link.external && (
                          <ArrowUpRight className="h-3.5 w-3.5 text-white/50" />
                        )}
                      </a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Secondary Pill CTA (mirrors OpenAI "Talk to us") */}
            <Link
              href="#contact"
              onClick={() => closeAllOverlays()}
              className="flex h-9 items-center justify-center whitespace-nowrap rounded-[40px] bg-white/[0.12] px-5 text-[14px] font-medium leading-none text-white transition-colors duration-200 ease-linear hover:bg-white/[0.2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Contact
            </Link>

            {/* Primary White Pill CTA (mirrors OpenAI "Try ChatGPT ↗") */}
            <Link
              href="#resume"
              onClick={() => closeAllOverlays()}
              className="flex h-9 items-center justify-center gap-1 whitespace-nowrap rounded-[40px] bg-white px-5 text-[14px] font-medium leading-none text-black transition-colors duration-200 ease-linear hover:bg-white/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
            </Link>
          </div>

          {/* Mobile & Tablet Controls (< 1024px) */}
          <div className="ml-auto flex items-center gap-1.5 lg:hidden">
            <Link
              href="#resume"
              onClick={() => {
                setIsMobileOpen(false);
                setMobileSubmenuId(null);
              }}
              className="hidden h-8 items-center justify-center gap-1 whitespace-nowrap rounded-[40px] bg-white px-4 text-[13px] font-medium leading-none text-black transition-colors hover:bg-white/85 sm:inline-flex"
            >
              <span>Resume</span>
              <ArrowUpRight className="h-3 w-3" strokeWidth={2} />
            </Link>

            <button
              type="button"
              aria-label={isSearchOpen ? "Close Search" : "Open Search"}
              aria-expanded={isSearchOpen}
              onClick={() => {
                setIsMobileOpen(false);
                setMobileSubmenuId(null);
                setIsSearchOpen((prev) => !prev);
              }}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-white/75 transition-colors hover:text-white"
            >
              {isSearchOpen && !isMobileOpen ? (
                <X className="h-4.5 w-4.5" strokeWidth={1.75} />
              ) : (
                <Search className="h-4.5 w-4.5" strokeWidth={1.75} />
              )}
            </button>

            <button
              type="button"
              aria-label={
                isMobileOpen ? "Close mobile navigation" : "Open mobile navigation"
              }
              aria-expanded={isMobileOpen}
              onClick={() => {
                setIsSearchOpen(false);
                setMobileSubmenuId(null);
                setIsMobileOpen((prev) => !prev);
              }}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-white transition-colors hover:text-white/75"
            >
              {isMobileOpen ? (
                <X className="h-5 w-5" strokeWidth={1.75} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>

        {/* Desktop Full-Width Mega-Menu Panel */}
        <AnimatePresence>
          {activeMenu && activeMenu.columns && (
            <motion.div
              key="mega-menu-panel"
              onMouseEnter={clearCloseTimer}
              onMouseLeave={scheduleCloseMenu}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: HEADER_EASE }}
              className="fixed inset-x-0 top-16 z-15 hidden bg-black text-white lg:block"
            >
              <div className="mx-auto w-full px-8 pb-16 pt-10 xl:px-[68px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeMenu.id}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -2 }}
                    transition={{ duration: 0.14, ease: HEADER_EASE }}
                    className={cn(
                      "grid items-start gap-y-10",
                      activeMenu.columns.length === 3
                        ? "max-w-[960px] grid-cols-[minmax(280px,1.4fr)_minmax(180px,1fr)_minmax(180px,1fr)] gap-x-16 xl:gap-x-24"
                        : "max-w-[780px] grid-cols-[minmax(300px,1.35fr)_minmax(220px,1fr)] gap-x-20 xl:gap-x-28"
                    )}
                  >
                    {activeMenu.columns.map((column) => (
                      <div key={column.heading}>
                        <p className="mb-4 text-[12px] font-normal leading-none tracking-[-0.005em] text-white/50">
                          {column.heading}
                        </p>
                        <ul
                          className={cn(
                            "flex flex-col",
                            column.size === "large" ? "gap-2.5" : "gap-2.5"
                          )}
                        >
                          {column.items.map((link) => (
                            <li key={link.label}>
                              <Link
                                href={link.href}
                                target={link.external ? "_blank" : undefined}
                                rel={
                                  link.external ? "noopener noreferrer" : undefined
                                }
                                onClick={() => closeAllOverlays()}
                                className={cn(
                                  "group inline-flex items-center transition-colors duration-100 ease-linear hover:text-white/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
                                  column.size === "large"
                                    ? "gap-2 text-[30px] font-medium leading-[1.2] tracking-[-0.025em] text-white xl:text-[32px]"
                                    : "gap-1 text-[13px] font-semibold leading-[1.35] text-white"
                                )}
                              >
                                <span>{link.label}</span>
                                {link.external && (
                                  <ArrowUpRight
                                    className={cn(
                                      "shrink-0 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
                                      column.size === "large"
                                        ? "h-[22px] w-[22px] text-white/90"
                                        : "h-3 w-3 text-white/80"
                                    )}
                                    strokeWidth={column.size === "large" ? 1.6 : 2}
                                  />
                                )}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Full-Width Search Overlay Panel */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              key="search-panel"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: HEADER_EASE }}
              className="fixed inset-x-0 top-16 z-15 bg-black text-white"
            >
              <div className="mx-auto w-full px-6 pb-14 pt-8 md:px-8 xl:px-[68px]">
                <div className="max-w-3xl">
                  <div className="flex items-center gap-3 border-b border-white/15 pb-4">
                    <Search className="h-5 w-5 shrink-0 text-white/50" strokeWidth={1.75} />
                    <input
                      ref={searchInputRef}
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search work, labs, stack, or journal..."
                      aria-label="Search portfolio"
                      className="w-full bg-transparent text-[22px] font-medium tracking-[-0.02em] text-white placeholder:text-white/35 focus:outline-none sm:text-[26px]"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery("")}
                        className="cursor-pointer rounded-full px-3 py-1 text-[12px] font-medium text-white/55 transition-colors hover:bg-white/10 hover:text-white"
                      >
                        Clear
                      </button>
                    )}
                  </div>

                  <div className="mt-7">
                    <p className="mb-3.5 text-[12px] font-normal text-white/50">
                      {searchQuery.trim() ? "Results" : "Quick Links"}
                    </p>
                    {filteredResults.length > 0 ? (
                      <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {filteredResults.map((entry) => (
                          <li key={`${entry.category}-${entry.title}`}>
                            <Link
                              href={entry.href}
                              target={entry.external ? "_blank" : undefined}
                              rel={
                                entry.external ? "noopener noreferrer" : undefined
                              }
                              onClick={() => {
                                setIsSearchOpen(false);
                                setSearchQuery("");
                              }}
                              className="group flex items-center justify-between rounded-lg px-3 py-2.5 transition-colors duration-100 hover:bg-white/[0.06]"
                            >
                              <div className="min-w-0">
                                <p className="truncate text-[15px] font-medium text-white">
                                  {entry.title}
                                </p>
                                <p className="truncate text-[12px] text-white/45">
                                  {entry.category}
                                </p>
                              </div>
                              <ArrowUpRight className="ml-3 h-4 w-4 shrink-0 text-white/40 transition-colors group-hover:text-white" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-[14px] text-white/50">
                        No matching pages found for &ldquo;{searchQuery}&rdquo;.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Heavy Frosted Blur Backdrop Below Mega-Menu / Search Panel */}
        <AnimatePresence>
          {hasDesktopBackdrop && (
            <motion.div
              key="header-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={closeAllOverlays}
              aria-hidden="true"
              className="fixed inset-x-0 bottom-0 top-16 z-10 bg-black/35 backdrop-blur-2xl"
            />
          )}
        </AnimatePresence>

        {/* Mobile Full-Screen Drawer (clip-path wipe matching OpenAI) */}
        <div
          aria-hidden={!isMobileOpen}
          className={cn(
            "fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto overscroll-none bg-black transition-[clip-path] duration-300 ease-[cubic-bezier(0.33,1,0.68,1)] lg:hidden",
            isMobileOpen
              ? "pointer-events-auto [clip-path:inset(0_0_0%_0)]"
              : "pointer-events-none [clip-path:inset(0_0_100%_0)]"
          )}
        >
          <div className="flex min-h-full flex-col justify-between px-6 pb-10 pt-8 md:px-8">
            <AnimatePresence mode="wait">
              {!mobileSubmenu ? (
                <motion.nav
                  key="mobile-root"
                  aria-label="Mobile Navigation"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.18, ease: DRAWER_CLIP_EASE }}
                  className="flex flex-col gap-2"
                >
                  {PRIMARY_NAV_ITEMS.map((item) => {
                    const hasMenu = Boolean(item.columns?.length);
                    if (hasMenu) {
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setMobileSubmenuId(item.id)}
                          className="w-full cursor-pointer text-left text-[40px] font-medium leading-[1.2] tracking-[-0.02em] text-white transition-colors duration-150 hover:text-white/60 sm:text-[48px]"
                        >
                          {item.label}
                        </button>
                      );
                    }
                    return (
                      <Link
                        key={item.id}
                        href={item.href ?? "#"}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noopener noreferrer" : undefined}
                        onClick={() => setIsMobileOpen(false)}
                        className="inline-flex w-fit items-center gap-[0.3em] text-[40px] font-medium leading-[1.2] tracking-[-0.02em] text-white transition-colors duration-150 hover:text-white/60 sm:text-[48px]"
                      >
                        <span>{item.label}</span>
                        {item.external && (
                          <ArrowUpRight className="h-[18px] w-[18px]" strokeWidth={2} />
                        )}
                      </Link>
                    );
                  })}
                </motion.nav>
              ) : (
                <motion.div
                  key={`mobile-sub-${mobileSubmenu.id}`}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 12 }}
                  transition={{ duration: 0.18, ease: DRAWER_CLIP_EASE }}
                  className="flex flex-col gap-8"
                >
                  <button
                    type="button"
                    onClick={() => setMobileSubmenuId(null)}
                    className="inline-flex w-fit cursor-pointer items-center gap-2 text-[14px] font-medium text-white/60 transition-colors hover:text-white"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>Back</span>
                  </button>

                  {mobileSubmenu.columns?.map((column) => (
                    <div key={column.heading}>
                      <p className="mb-3 text-[12px] font-normal text-white/50">
                        {column.heading}
                      </p>
                      <ul className="flex flex-col gap-2.5">
                        {column.items.map((link) => (
                          <li key={link.label}>
                            <Link
                              href={link.href}
                              target={link.external ? "_blank" : undefined}
                              rel={
                                link.external ? "noopener noreferrer" : undefined
                              }
                              onClick={() => {
                                setIsMobileOpen(false);
                                setMobileSubmenuId(null);
                              }}
                              className={cn(
                                "inline-flex items-center gap-1.5 text-white transition-colors hover:text-white/60",
                                column.size === "large"
                                  ? "text-[30px] font-medium leading-[1.2] tracking-[-0.02em] sm:text-[34px]"
                                  : "text-[15px] font-medium leading-[1.4]"
                              )}
                            >
                              <span>{link.label}</span>
                              {link.external && (
                                <ArrowUpRight
                                  className={
                                    column.size === "large"
                                      ? "h-5 w-5 text-white/80"
                                      : "h-3.5 w-3.5 text-white/60"
                                  }
                                />
                              )}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Mobile Drawer Footer CTAs */}
            <div className="mt-12 flex flex-col gap-6 border-t border-white/10 pt-6">
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                {SOCIAL_MENU_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    onClick={() => setIsMobileOpen(false)}
                    className="inline-flex items-center gap-1 text-[13px] font-medium text-white/65 transition-colors hover:text-white"
                  >
                    <span>{link.label}</span>
                    {link.external && <ArrowUpRight className="h-3 w-3" />}
                  </a>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  href="#contact"
                  onClick={() => {
                    setIsMobileOpen(false);
                    setMobileSubmenuId(null);
                  }}
                  className="flex h-11 flex-1 items-center justify-center rounded-[40px] bg-white/[0.12] px-6 text-[14px] font-medium text-white transition-colors hover:bg-white/[0.2]"
                >
                  Contact
                </Link>
                <Link
                  href="#resume"
                  onClick={() => {
                    setIsMobileOpen(false);
                    setMobileSubmenuId(null);
                  }}
                  className="flex h-11 flex-1 items-center justify-center gap-1.5 rounded-[40px] bg-white px-6 text-[14px] font-medium text-black transition-colors hover:bg-white/85"
                >
                  <span>Resume</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
