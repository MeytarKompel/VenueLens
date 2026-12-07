import "./BackButton.css";

export function BackButton({ onClick, className = "" }) {
  return (
    <button
      type="button"
      className={`back-button ${className}`}
      onClick={onClick}
    >
      Back
    </button>
  );
}
