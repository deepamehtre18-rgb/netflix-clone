import './LoadingSpinner.css';

export function LoadingSpinner() {
  return (
    <div className="loading-spinner-wrap">
      <div className="loading-spinner" />
      <p className="loading-text">Loading movies...</p>
    </div>
  );
}
