(function () {
  'use strict';

  const container = document.getElementById('sections');
  const btnPdf = document.getElementById('btnPdf');
  const btnPpt = document.getElementById('btnPpt');

  if (typeof SECTIONS === 'undefined') return;

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  function render() {
    container.innerHTML = SECTIONS.map(function (s) {
      const isHero = s.type === 'hero';
      const isCase = s.type === 'case';
      const narrow = s.type === 'narrow';
      const label = s.label ? '<p class="section-label">' + escapeHtml(s.label) + '</p>' : '';
      const headingTag = isHero ? 'h1' : 'h2';
      const title = s.title ? '<' + headingTag + '>' + escapeHtml(s.title) + '</' + headingTag + '>' : '';
      const subtitle = s.subtitle ? '<p class="subtitle">' + escapeHtml(s.subtitle) + '</p>' : '';
      const meta = s.meta && isHero ? '<div class="hero-meta">' + s.meta + '</div>' : '';
      const instructor = s.instructor && isHero ? '<div class="hero-instructor">' + s.instructor + '</div>' : '';
      const body = s.body ? '<div class="section-body">' + s.body + '</div>' : '';
      const img = s.image ? '<figure class="section-figure"><img src="' + s.image + '" alt="" loading="lazy" decoding="async"></figure>' : '';

      const classes = ['section', s.type || 'default'];
      if (narrow) classes.push('narrow');
      if (isCase) classes.push('case');

      return (
        '<section id="' + (s.id || '') + '" class="' + classes.join(' ') + '" aria-label="' + escapeHtml(s.title || s.label || '') + '">' +
        '<div class="section-inner">' +
        img +
        label +
        title +
        subtitle +
        instructor +
        meta +
        body +
        '</div></section>'
      );
    }).join('');

  }

  function downloadPdf() {
    window.print();
  }

  function downloadPpt() {
    if (typeof PptxGenJS === 'undefined') {
      alert('PPT library not loaded. Check your connection.');
      return;
    }
    const pptx = new PptxGenJS();
    pptx.defineLayout({ name: 'CUSTOM', width: 10, height: 5.625 });
    pptx.layout = 'CUSTOM';
    pptx.author = 'Agent Valley';
    pptx.title = 'How to Start a Business Using Only AI';

    const darkBg = '0A0A0E';
    const accent = '00D4AA';
    const textColor = 'E4E4E9';
    const mutedColor = '7A7A86';

    function stripHtml(html) {
      if (!html) return '';
      const div = document.createElement('div');
      div.innerHTML = html;
      return div.textContent.replace(/\s+/g, ' ').trim();
    }

    SECTIONS.forEach(function (slide, i) {
      const s = pptx.addSlide();
      s.background = { color: darkBg };
      const title = slide.title || '';
      const body = stripHtml(slide.body || '') + (slide.subtitle ? ' ' + slide.subtitle : '');
      const lines = body.slice(0, 800).split(/(?=.{1,80}\s)/).slice(0, 12).join('\n');
      s.addText(title, {
        x: 0.5, y: 0.4, w: 9, h: 1.2,
        fontSize: 22,
        bold: true,
        color: textColor,
        fontFace: 'Arial',
        breakLine: true
      });
      if (lines) {
        s.addText(lines, {
          x: 0.5, y: 1.8, w: 9, h: 3,
          fontSize: 12,
          color: mutedColor,
          fontFace: 'Arial',
          breakLine: true
        });
      }
      s.addText((i + 1) + ' / ' + SECTIONS.length, {
        x: 9, y: 5.2, w: 0.8, h: 0.3,
        fontSize: 10,
        color: accent,
        align: 'right'
      });
    });

    pptx.writeFile({ fileName: 'Agent-Valley-Workshop-How-to-Start-a-Business-Using-Only-AI.pptx' });
  }

  if (btnPdf) btnPdf.addEventListener('click', downloadPdf);
  if (btnPpt) btnPpt.addEventListener('click', downloadPpt);

  render();

  // Accordion interaction for founder tool stack (click, not hover)
  container.addEventListener('click', function (e) {
    var toggle = e.target.closest('.stack-row-toggle');
    if (!toggle || !container.contains(toggle)) return;
    var row = toggle.closest('.stack-row');
    if (!row) return;
    var isOpen = row.classList.contains('open');
    container.querySelectorAll('.stack-row.open').forEach(function (openRow) {
      openRow.classList.remove('open');
    });
    if (!isOpen) {
      row.classList.add('open');
    }
  });
})();
