(function () {
  'use strict';

  const container = document.getElementById('sections');
  const btnPdf = document.getElementById('btnPdf');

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

  if (btnPdf) btnPdf.addEventListener('click', downloadPdf);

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
