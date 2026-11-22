(function () {
  const root = document.documentElement;
  const toggle = document.getElementById('theme-toggle');
  if (!toggle) return;

  const media = window.matchMedia('(prefers-color-scheme: dark)');
  const hl = document.getElementById('hl');

  function current() {
    return root.dataset.theme || (media.matches ? 'dark' : 'light');
  }

  function setHl(theme) {
    if (hl) hl.href = `/giallo-${theme}.css`;
  }

  toggle.addEventListener('click', () => {
    const next = current() === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    setHl(next);
    try {
      sessionStorage.setItem('theme', next);
    } catch (e) {}
  });

  media.addEventListener('change', (e) => {
    if (!root.dataset.theme) setHl(e.matches ? 'dark' : 'light');
  });
})();
