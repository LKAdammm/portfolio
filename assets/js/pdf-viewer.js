/* PDF fullscreen viewer */
(function () {
  document.addEventListener('DOMContentLoaded', () => {
    const triggers = document.querySelectorAll('[data-pdf-fullscreen]');
    if (!triggers.length) return;

    let overlay = document.getElementById('pdf-fs-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'pdf-fs-overlay';
      overlay.className = 'pdf-fullscreen-overlay';
      overlay.innerHTML = `
        <div class="bar">
          <span class="filename" style="font-family:var(--font-mono);font-size:12px;color:var(--text)">// document</span>
          <div style="display:flex;gap:8px">
            <a class="pdf-tool-btn" id="pdf-fs-download" download>↓ Télécharger</a>
            <button class="pdf-tool-btn" id="pdf-fs-close">✕ Fermer</button>
          </div>
        </div>
        <iframe id="pdf-fs-frame" title="PDF plein écran"></iframe>
      `;
      document.body.appendChild(overlay);
    }
    const frame = overlay.querySelector('#pdf-fs-frame');
    const dl = overlay.querySelector('#pdf-fs-download');
    const fname = overlay.querySelector('.filename');
    const closeBtn = overlay.querySelector('#pdf-fs-close');

    triggers.forEach(t => {
      t.addEventListener('click', (e) => {
        e.preventDefault();
        const src = t.getAttribute('data-pdf-fullscreen');
        const name = t.getAttribute('data-pdf-name') || 'document.pdf';
        frame.src = src;
        dl.href = src;
        fname.textContent = '// ' + name;
        overlay.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });
    function close() {
      overlay.classList.remove('open');
      frame.src = 'about:blank';
      document.body.style.overflow = '';
    }
    closeBtn.addEventListener('click', close);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && overlay.classList.contains('open')) close(); });
  });
})();
