// Adds "Explore our services" links (one per service page) at the top of the Services section,
// and the same links to the footer, once the site has loaded. Helps visitors and Google find every service page.
(function () {
  var LINKS = '<li><a href="/services/landscape-design">Landscape Design &amp; Installation</a></li><li><a href="/services/pavers-hardscaping">Pavers &amp; Hardscaping</a></li><li><a href="/services/tree-palm-services">Tree &amp; Palm Services</a></li><li><a href="/services/irrigation-landscape-lighting">Irrigation &amp; Landscape Lighting</a></li><li><a href="/services/land-clearing">Land Clearing &amp; Site Preparation</a></li><li><a href="/services/commercial-landscaping">Commercial Landscaping</a></li><li><a href="/services/sports-fields">Sports Field Development</a></li><li><a href="/services/lawn-care">Lawn Care &amp; Property Maintenance</a></li>';
  var CSS = '#ag-svc-links{max-width:80rem;margin:48px auto 0;padding:0 20px}' +
    '#ag-svc-links.ag-top{max-width:none;margin:0 0 48px;padding:0}' +
    '#ag-svc-links p{margin:0 0 14px;font:600 .75rem/1 Manrope,system-ui,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#e2ad48}' +
    '#ag-svc-links ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:10px}' +
    '#ag-svc-links a{display:inline-flex;padding:10px 18px;border-radius:999px;border:1px solid rgba(26,54,39,.18);background:#fff;color:#1a3627;font:600 .9rem/1.3 Manrope,system-ui,sans-serif;text-decoration:none}' +
    '#ag-svc-links a:hover{border-color:#1a3627}' +
    '#ag-foot-svc a:hover{color:#a3d9a5}' +
    '@media (min-width:768px){footer .md\\:grid-cols-5{grid-template-columns:repeat(5,minmax(0,1fr))}}';
  function add() {
    var sec = document.getElementById('services');
    if (!sec) return false;
    if (!document.getElementById('ag-svc-links')) {
      var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
      var box = document.createElement('div');
      box.id = 'ag-svc-links';
      box.innerHTML = '<p>Explore our services</p><ul>' + LINKS + '<li><a href="/services" style="background:#e2ad48;border-color:#e2ad48;color:#10241a">See all services &#x2192;</a></li></ul>';
      // Put it first in the Services section, above the "Our services" label and heading; fall back to the end of the section.
      var list = sec.querySelector('ul');
      var grid = list && list.parentNode;
      if (grid && grid.parentNode && grid !== sec) { box.className = 'ag-top'; grid.parentNode.insertBefore(box, grid.parentNode.firstChild); }
      else sec.appendChild(box);
    }
    var nav = document.querySelector('footer nav[aria-label="Footer"]');
    if (nav && !document.getElementById('ag-foot-svc')) {
      var col = document.createElement('nav');
      col.id = 'ag-foot-svc';
      col.setAttribute('aria-label', 'Services');
      col.innerHTML = '<p class="text-xs font-semibold uppercase tracking-[0.2em] text-cream-50">Services</p><ul class="mt-4 space-y-2 text-sm">' + LINKS + '</ul>';
      nav.parentNode.insertBefore(col, nav.nextSibling);
      if (nav.parentNode.classList.contains('md:grid-cols-4')) { nav.parentNode.classList.remove('md:grid-cols-4'); nav.parentNode.classList.add('md:grid-cols-5'); }
    }
    return true;
  }
  function start() {
    if (add() && document.getElementById('ag-foot-svc')) return;
    var obs = new MutationObserver(function () { if (add() && document.getElementById('ag-foot-svc')) obs.disconnect(); });
    obs.observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
