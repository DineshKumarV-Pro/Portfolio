import "@/styles/foundations/system-pages.css";

export default function Loading() {
  return (
    <div className="sys-loading" role="status" aria-live="polite">
      <span className="sys-loading__bar" aria-hidden="true" />
      <span className="sr-only">Loading page…</span>
    </div>
  );
}
