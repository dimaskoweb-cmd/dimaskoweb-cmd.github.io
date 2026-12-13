(() => {
  'use strict';

  const svgBox = document.getElementById('svg-box');
  const mobBox = document.getElementById('mobile-map');
  if (!svgBox || !mobBox) return;

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function buildMobileMap() {
    const svg = svgBox.querySelector('svg');
    if (!svg) return;

    if (!svg.getAttribute('preserveAspectRatio')) {
      svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    }

    const colTitles = Array.from(svg.querySelectorAll(':scope > text')).map(t => t.textContent.trim());
    const groups = { dir: [], sec: [], theme: [] };

    svg.querySelectorAll('g.m-node').forEach(g => {
      const kind = g.dataset.kind;
      const id = g.dataset.id;
      if (!groups[kind]) return;
      const rects = g.querySelectorAll('rect');
      const texts = g.querySelectorAll('text');
      const fill = (rects[0] && rects[0].getAttribute('fill')) || '#FFFAF5';
      const color = (rects[0] && rects[0].getAttribute('stroke')) || '#1A1816';
      const label = (texts[0] && texts[0].textContent.trim()) || '';
      const sub = (texts[1] && texts[1].textContent.trim()) || '';
      groups[kind].push({ kind, id, fill, color, label, sub });
    });

    const renderGroup = (title, items, colsCls, isTheme) => `
      <div class="mm-group">
        <div class="mm-group-title">${escapeHtml(title)}</div>
        <div class="mm-grid ${colsCls}">
          ${items.map(it => `
            <button type="button" class="mm-node${isTheme ? ' is-theme' : ''}" data-kind="${escapeHtml(it.kind)}" data-id="${escapeHtml(it.id)}" style="--node-color:${escapeHtml(it.color)};--node-fill:${escapeHtml(it.fill)}">
              <b>${escapeHtml(it.label)}</b>
              <span>${escapeHtml(it.sub)}</span>
            </button>
          `).join('')}
        </div>
      </div>
    `;

    mobBox.innerHTML =
      renderGroup(colTitles[0] || 'НАПРАВЛЕНИЯ', groups.dir, 'cols-3', false) +
      renderGroup(colTitles[1] || 'ОТРАСЛИ', groups.sec, 'cols-2', false) +
      renderGroup(colTitles[2] || 'ТЕМЫ ВЭД', groups.theme, 'cols-2', true);

    mobBox.querySelectorAll('.mm-node').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = svgBox.querySelector(`g.m-node[data-kind="${btn.dataset.kind}"][data-id="${btn.dataset.id}"]`);
        if (target) target.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      });
    });

    syncHighlights();
  }

  function syncHighlights() {
    mobBox.querySelectorAll('.mm-node').forEach(btn => {
      const target = svgBox.querySelector(`g.m-node[data-kind="${btn.dataset.kind}"][data-id="${btn.dataset.id}"]`);
      if (!target) return;
      btn.classList.toggle('active', target.classList.contains('active'));
      btn.classList.toggle('dim', target.classList.contains('dim'));
    });
  }

  const observer = new MutationObserver(mutations => {
    let needsRebuild = false;
    let needsSync = false;
    for (const m of mutations) {
      if (m.type === 'childList') {
        needsRebuild = true;
        break;
      }
      if (m.type === 'attributes' && m.attributeName === 'class') {
        needsSync = true;
      }
    }
    if (needsRebuild) buildMobileMap();
    else if (needsSync) syncHighlights();
  });

  observer.observe(svgBox, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['class']
  });

  buildMobileMap();
})();
