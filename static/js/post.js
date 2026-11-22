(function () {
  function initOutdateAlert() {
    const alert = document.getElementById('outdate_alert');
    if (!alert) return;
    const publish = document.getElementById('publish');
    const updated = document.getElementById('updated');
    if (!publish) return;

    const updateDate = new Date((updated || publish).textContent);
    if (Number.isNaN(updateDate.getTime())) return;

    const intervalDays = Math.floor((Date.now() - updateDate.getTime()) / (24 * 60 * 60 * 1000));
    const alertDays = parseInt(alert.dataset.days, 10);
    if (!Number.isNaN(alertDays) && intervalDays >= alertDays) {
      alert.querySelector('.content').textContent =
        alert.dataset.alertTextBefore + intervalDays + alert.dataset.alertTextAfter;
      alert.classList.remove('hidden');
    }
  }

  function initTocIndicate() {
    const toc = document.querySelector('aside nav');
    if (!toc) return;

    const headers = document.querySelectorAll('h2, h3');
    const tocMap = new Map();
    headers.forEach((header) => tocMap.set(header, toc.querySelector(`a[href="#${header.id}"]`)));

    let active = null;
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const target = tocMap.get(entry.target);
      if (!target || target === active) return;
      if (active) active.classList.remove('active');
      target.classList.add('active');
      active = target;
    }), { rootMargin: '-9% 0px -90% 0px' });

    headers.forEach((header) => observer.observe(header));
  }

  initOutdateAlert();
  initTocIndicate();
})();
