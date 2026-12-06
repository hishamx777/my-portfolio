"use client";

// The label is picked by CSS from <html data-theme>, so the server and the
// browser render the same markup and nothing jumps after hydration.
export function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };

  return (
    <button type="button" className="tgl" onClick={toggle}>
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor" />
      </svg>
      <span className="sr-only">Switch to </span>
      <span className="to-dark">Blackboard</span>
      <span className="to-light">Notebook</span>
      <span className="sr-only"> theme</span>
    </button>
  );
}
