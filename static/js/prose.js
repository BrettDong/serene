(function () {
  function initCopyButtons() {
    const cfg = document.getElementById('copy-cfg');
    if (!cfg) return;
    const copyIcon = cfg.dataset.copyIcon;
    const checkIcon = cfg.dataset.checkIcon;

    document.querySelectorAll('.prose pre:not(.mermaid)').forEach((block) => {
      if (block.closest('.codeblock')) return;

      const wrapper = document.createElement('div');
      wrapper.className = 'codeblock';
      block.parentNode.insertBefore(wrapper, block);
      wrapper.appendChild(block);

      const btn = document.createElement('button');
      btn.className = 'copy';
      btn.setAttribute('aria-label', 'copy');
      btn.innerHTML = copyIcon;

      btn.addEventListener('click', () => {
        const code = block.querySelector('code');
        navigator.clipboard.writeText(code ? code.textContent : block.textContent).then(() => {
          btn.innerHTML = checkIcon;
          btn.classList.add('copied');
          setTimeout(() => {
            btn.innerHTML = copyIcon;
            btn.classList.remove('copied');
          }, 2000);
        }).catch(() => {});
      });

      wrapper.appendChild(btn);
    });
  }

  function initFootnoteBacklinks() {
    const prose = document.querySelector('.prose');
    if (!prose) return;
    const backlinkIcon = prose.dataset.backlinkIcon;

    document.querySelectorAll('.footnote-definition').forEach((footnote) => {
      const backlink = document.createElement('button');
      backlink.className = 'backlink';
      backlink.setAttribute('aria-label', 'backlink');
      backlink.innerHTML = backlinkIcon;
      backlink.addEventListener('click', () => {
        const reference = document.querySelector(`.footnote-reference a[href="#${footnote.id}"]`);
        if (!reference) return;
        window.scrollTo({
          top: reference.getBoundingClientRect().top + window.scrollY - 50,
        });
      });
      footnote.appendChild(backlink);
    });
  }

  function initImgLightense() {
    if (typeof Lightense !== 'function') return;
    window.addEventListener('load', () => {
      Lightense('.prose img', { background: 'rgba(43, 43, 43, 0.19)' });
    });
  }

  initCopyButtons();
  initFootnoteBacklinks();
  initImgLightense();
})();
