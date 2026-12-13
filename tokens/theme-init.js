// Apply the stored theme before first paint, so there is no flash of the wrong mode.
// Load it as a classic script in <head>, before any stylesheet:
//   <script src="/theme-init.js"></script>
// A file of its own rather than an inline script, so a strict Content-Security-Policy can refuse inline scripts.
// The stored value is 'light', 'dark' or absent (absent = follow the operating system).
try {
  const t = localStorage.getItem('cs-theme');
  if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t;
} catch {}
