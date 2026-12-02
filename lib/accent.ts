const STORAGE_KEY = "accent";

function apply(color: string) {
  document.documentElement.style.setProperty("--accent", color);
}

// Change the site's accent colour and remember it for the next visit.
export function setAccent(color: string) {
  apply(color);
  try {
    localStorage.setItem(STORAGE_KEY, color);
  } catch {
    // Storage can be blocked (e.g. private browsing); the colour still applies for this visit.
  }
}

// Bring back the colour saved by setAccent, if there is one.
export function restoreAccent() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) apply(saved);
  } catch {
    // Nothing saved or storage blocked: keep the default peach.
  }
}
