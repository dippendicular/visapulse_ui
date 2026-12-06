export function PageLoader({ initial = false }: { initial?: boolean }) {
  return (
    <div className={initial ? 'page-loader page-loader-initial' : 'page-loader'} role="status" aria-live="polite" aria-label="Loading page">
      <div className="page-loader-content">
        <span className="page-loader-mark" aria-hidden>V<span>P</span></span>
        <span className="page-loader-track" aria-hidden><span /></span>
        <span className="page-loader-caption">Preparing your page</span>
      </div>
    </div>
  );
}
