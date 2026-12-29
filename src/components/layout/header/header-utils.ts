import type { HeaderVariant } from "@/data/navigation/header-data";

export function resolveHeaderVariant(pathname: string): HeaderVariant {
  if (pathname === "/") return "home";
  if (pathname === "/about") return "paper";
  if (pathname === "/insights") return "blog";
  return "default";
}

export function isNavItemActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
