(function () {
  'use strict';
  var storageKey = 'ameetis-theme';
  var root = document.documentElement;
  var systemPreference = window.matchMedia('(prefers-color-scheme: dark)');
  var selectedTheme = null;
  try {
    var stored = window.localStorage.getItem(storageKey);
    if (stored === 'dark' || stored === 'light') selectedTheme = stored;
  } catch (_) {}

  function applyTheme(theme, announce) {
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === 'dark' ? '#0c0e14' : '#f8f9fc';
    document.querySelectorAll('.theme-toggle').forEach(function (button) {
      var next = theme === 'dark' ? 'روشن' : 'تیره';
      button.setAttribute('aria-label', 'تغییر به حالت ' + next);
      button.setAttribute('title', 'تغییر به حالت ' + next);
      var label = button.querySelector('.theme-toggle-label');
      if (label) label.textContent = 'حالت ' + next;
    });
    var announcer = document.getElementById('theme-announcer');
    if (announcer && announce) announcer.textContent = 'حالت ' + (theme === 'dark' ? 'تیره' : 'روشن') + ' فعال شد.';
  }

  function systemTheme() {
    return systemPreference.matches ? 'dark' : 'light';
  }
  // Applied in the document head, before styles and content are painted.
  applyTheme(selectedTheme || systemTheme(), false);
  document.addEventListener('DOMContentLoaded', function () {
    applyTheme(selectedTheme || systemTheme(), false);
  });
  document.addEventListener('click', function (event) {
    if (!event.target.closest || !event.target.closest('.theme-toggle')) return;
    selectedTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { window.localStorage.setItem(storageKey, selectedTheme); } catch (_) {}
    applyTheme(selectedTheme, true);
  });
  systemPreference.addEventListener('change', function () {
    if (!selectedTheme) applyTheme(systemTheme(), false);
  });
  window.addEventListener('storage', function (event) {
    if (event.key !== storageKey && event.key !== null) return;
    selectedTheme = event.newValue === 'dark' || event.newValue === 'light' ? event.newValue : null;
    applyTheme(selectedTheme || systemTheme(), false);
  });
})();
