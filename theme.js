// Run in the head so a saved preference applies before the page is painted.
(() => {
  const key = 'kaiting.homepage.theme';
  const root = document.documentElement;

  function apply(value) {
    if (value === 'light' || value === 'dark') {
      root.dataset.theme = value;
    } else {
      // No override. CSS follows the system, including changes while reading.
      delete root.dataset.theme;
    }
  }

  function restore() {
    try {
      apply(localStorage.getItem(key));
    } catch {
      // When storage is unavailable, keep the current tab's choice.
    }
  }

  restore();
  document.addEventListener('DOMContentLoaded', () => {
    const picker = document.querySelector('.theme-picker');
    const select = picker.querySelector('select');

    function syncSelection() {
      select.value = root.dataset.theme || 'auto';
    }

    syncSelection();
    picker.hidden = false;
    select.addEventListener('change', () => {
      apply(select.value);
      try {
        if (select.value === 'auto') localStorage.removeItem(key);
        else localStorage.setItem(key, select.value);
      } catch {
        // The page has already switched, even if the preference can't be saved.
      }
    });

    window.addEventListener('storage', event => {
      if (event.key === key || event.key === null) {
        restore();
        syncSelection();
      }
    });
    window.addEventListener('pageshow', event => {
      if (event.persisted) restore();
      syncSelection();
    });
  });
})();
