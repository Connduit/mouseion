(() => {
  const key = 'mouseion.theme';
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');
  let button;

  function apply(theme) {
    const dark = theme === 'dark' || (theme !== 'light' && system.matches);
    root.dataset.theme = dark ? 'dark' : 'light';
    if (button) {
      button.querySelector(".mode-label").textContent = dark ? "Light mode" : "Dark mode";
      button.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
      button.setAttribute('aria-label', button.title);
    }
  }

  function restore() {
    let saved;
    try { saved = localStorage.getItem(key); } catch { /* Storage is optional. */ }
    apply(saved);
  }

  restore();
  system.addEventListener('change', restore);
  addEventListener('storage', restore);
  addEventListener('pageshow', restore);
  document.addEventListener('DOMContentLoaded', () => {
    button = document.createElement('button');
    button.type = 'button';
    button.className = 'theme-switch';
    button.innerHTML = `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
      <path class="moon" d="M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z"/>
      <g class="sun">
        <circle cx="12" cy="12" r="4"/>
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>
      </g>
    </svg><span class="mode-label"></span>`;
    apply(root.dataset.theme);
    button.onclick = () => {
      apply(root.dataset.theme === 'dark' ? 'light' : 'dark');
      try { localStorage.setItem(key, root.dataset.theme); } catch { /* Keep this page usable. */ }
    };
    document.querySelector('header nav').append(button);
  });
})();
