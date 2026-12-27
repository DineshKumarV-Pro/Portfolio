import type { InsightArticle } from "@/lib/insights-content";

interface InsightCoverProps {
  article: InsightArticle;
  variant: "peek" | "thumb" | "card" | "hero";
  className?: string;
}

/**
 * Renders an article cover image when provided, or a clean editorial
 * typographic draft plate matching the portfolio palette (zero external assets).
 */
export function InsightCover({
  article,
  variant,
  className = "",
}: InsightCoverProps) {
  const imageSrc =
    variant === "peek"
      ? article.homeImage
      : variant === "thumb"
        ? article.thumb ?? article.homeImage
        : variant === "hero"
          ? article.heroImage ?? article.homeImage
          : article.thumb ?? article.homeImage;

  if (imageSrc) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        alt={variant === "peek" ? "" : article.coverAlt}
        loading={variant === "hero" ? "eager" : "lazy"}
        decoding="async"
        className={`hb-img ${className}`.trim()}
        src={imageSrc}
      />
    );
  }

  return (
    <div
      className={`ins-plate ins-plate--${article.coverTheme} ins-plate--${variant} ${className}`.trim()}
      role={variant === "peek" ? undefined : "img"}
      aria-label={variant === "peek" ? undefined : article.coverAlt}
      aria-hidden={variant === "peek" ? true : undefined}
    >
      <span className="ins-plate__tag" aria-hidden="true">
        {article.status === "draft" ? "DRAFT" : article.category.toUpperCase()}
      </span>
      <span className="ins-plate__label" aria-hidden="true">
        {variant === "thumb" ? article.thumbLabel : article.coverLabel}
      </span>
    </div>
  );
}
