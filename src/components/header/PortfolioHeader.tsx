export function PortfolioHeader() {
  return (
    <header className="portfolio-header">
      <a className="portfolio-header__brand" href="#hero" aria-label="Dinesh Kumar, back to top">
        <img src="/hero/dinesh-red-dot.svg" alt="Dinesh Kumar" width="112" height="34" />
      </a>
      <span className="portfolio-header__descriptor">Creative Developer&nbsp; · &nbsp;Design Engineer</span>
    </header>
  );
}
