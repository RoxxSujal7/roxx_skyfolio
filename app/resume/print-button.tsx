"use client";

export function PrintResumeButton() {
  return (
    <button type="button" className="resume-print-btn" onClick={() => window.print()}>
      Print / Save PDF
    </button>
  );
}
