// "Free estimate" section with a button to the estimate quiz (estimate.vanterrafl.com).
// Added to the page just above the Contact section (below Service areas) once the site has loaded.
(function () {
  var HTML = `<section id="estimate" aria-labelledby="ve-h">
  <div class="ve-wrap">
    <div>
      <p class="ve-eyebrow">Free estimate</p>
      <h2 id="ve-h">Tell us about your <em>property.</em></h2>
      <p class="ve-lead">Answer 4 quick questions, pick a time for your free visit, and add photos if you like. It takes about 60 seconds.</p>
      <ul>
        <li>Free estimates</li>
        <li>Fully insured team</li>
        <li>Serving Central Florida &amp; the surrounding areas</li>
      </ul>
      <p class="ve-call">Rather talk? Call or text <a href="tel:+13213711673">321-371-1673</a>.</p>
    </div>
    <div class="ve-card">
      <a class="ve-btn" href="https://estimate.vanterrafl.com/?utm_source=website&amp;utm_medium=estimate_section">Start my free estimate<span class="ve-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></span></a>
      <p class="ve-note">Free · No obligation · Homes, businesses and HOAs</p>
    </div>
  </div>
</section>`;

  function insert() {
    if (document.getElementById('estimate')) return true;
    var anchor = document.getElementById('contact');
    if (!anchor || !anchor.parentNode) return false;
    var tpl = document.createElement('template');
    tpl.innerHTML = HTML;
    anchor.parentNode.insertBefore(tpl.content.firstElementChild, anchor);
    // If someone opened the page at /#estimate, jump there now that it exists.
    if (location.hash === '#estimate') document.getElementById('estimate').scrollIntoView();
    return true;
  }

  function start() {
    if (insert()) return;
    var obs = new MutationObserver(function () { if (insert()) obs.disconnect(); });
    obs.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
