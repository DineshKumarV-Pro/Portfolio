import "./header.css";

export { SiteHeader } from "./site-header";
export type { SiteHeaderProps } from "./site-header";
export { isNavItemActive, resolveHeaderVariant } from "./header-utils";
export { HEADER_COPY } from "@/data/navigation/header-data";
export type {
  HeaderConfig,
  HeaderNavItem,
  HeaderVariant,
} from "@/data/navigation/header-data";
