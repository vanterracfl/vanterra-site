// AmeriGrass Luxury Landscapes "Service areas" tabs section. Styles: service-areas.css
// It is added to the page just above the Contact section once the site has loaded.
(function () {
  var HTML = `<section id="vt-areas" aria-labelledby="vt-areas-h">
  <div class="vt-wrap">
    <div class="vt-head">
      <div>
        <p class="vt-eyebrow">Service areas</p>
        <h2 id="vt-areas-h">Serving all of <span>Central Florida.</span></h2>
      </div>
      <p class="vt-sub">Pick your county to see the cities we cover. Don't see yours? Call or text. We serve the surrounding areas too.</p>
    </div>

    <div class="vt-tabs" role="tablist" aria-label="Service areas by county">
      <button class="vt-tab" role="tab" id="vt-t-orange" aria-controls="vt-p-orange" aria-selected="true" data-county="Orange County">Orange County</button>
      <button class="vt-tab" role="tab" id="vt-t-osceola" aria-controls="vt-p-osceola" aria-selected="false" tabindex="-1" data-county="Osceola County">Osceola County</button>
      <button class="vt-tab" role="tab" id="vt-t-seminole" aria-controls="vt-p-seminole" aria-selected="false" tabindex="-1" data-county="Seminole County">Seminole County</button>
      <button class="vt-tab" role="tab" id="vt-t-lake" aria-controls="vt-p-lake" aria-selected="false" tabindex="-1" data-county="Lake County">Lake County</button>
      <button class="vt-tab" role="tab" id="vt-t-polk" aria-controls="vt-p-polk" aria-selected="false" tabindex="-1" data-county="Polk County">Polk County</button>
    </div>

    <div class="vt-grid">
      <div>
        <!-- EDIT THE CITIES BELOW: one <li> per city. These are sample cities: replace them with the areas you really serve. -->
        <div class="vt-panel" role="tabpanel" id="vt-p-orange" aria-labelledby="vt-t-orange">
          <h3>Orange County</h3>
          <p class="vt-lead">Front-yard makeovers, new sod and lawn care, plant beds and pavers for homeowners from Orlando to Winter Garden.</p>
          <p class="vt-label">Cities we serve</p>
          <ul class="vt-cities"><li>Orlando</li><li>Winter Park</li><li>Winter Garden</li><li>Apopka</li><li>Ocoee</li><li>Windermere</li><li>Maitland</li></ul>
          <div class="vt-svc"><span>Landscape design &amp; installation</span><span>Pavers &amp; hardscapes</span><span>Sod &amp; lawn restoration</span><span>Lawn care plans</span></div>
        </div>
        <div class="vt-panel" role="tabpanel" id="vt-p-osceola" aria-labelledby="vt-t-osceola" hidden>
          <h3>Osceola County</h3>
          <p class="vt-lead">Curb-appeal installs and lawn care for Kissimmee, St. Cloud and the surrounding neighborhoods, including HOA communities.</p>
          <p class="vt-label">Cities we serve</p>
          <ul class="vt-cities"><li>Kissimmee</li><li>St. Cloud</li><li>Celebration</li><li>Poinciana</li><li>Harmony</li></ul>
          <div class="vt-svc"><span>Landscape design &amp; installation</span><span>Pavers &amp; hardscapes</span><span>Sod &amp; lawn restoration</span><span>Lawn care plans</span></div>
        </div>
        <div class="vt-panel" role="tabpanel" id="vt-p-seminole" aria-labelledby="vt-t-seminole" hidden>
          <h3>Seminole County</h3>
          <p class="vt-lead">Landscape design, fresh sod and plant beds for homes across Seminole County.</p>
          <p class="vt-label">Cities we serve</p>
          <ul class="vt-cities"><li>Lake Mary</li><li>Sanford</li><li>Oviedo</li><li>Longwood</li><li>Winter Springs</li><li>Altamonte Springs</li><li>Casselberry</li></ul>
          <div class="vt-svc"><span>Landscape design &amp; installation</span><span>Pavers &amp; hardscapes</span><span>Sod &amp; lawn restoration</span><span>Lawn care plans</span></div>
        </div>
        <div class="vt-panel" role="tabpanel" id="vt-p-lake" aria-labelledby="vt-t-lake" hidden>
          <h3>Lake County</h3>
          <p class="vt-lead">Landscaping and lawn care across Lake County, from Clermont to Mount Dora.</p>
          <p class="vt-label">Cities we serve</p>
          <ul class="vt-cities"><li>Clermont</li><li>Minneola</li><li>Groveland</li><li>Mount Dora</li><li>Eustis</li><li>Leesburg</li></ul>
          <div class="vt-svc"><span>Landscape design &amp; installation</span><span>Pavers &amp; hardscapes</span><span>Sod &amp; lawn restoration</span><span>Lawn care plans</span></div>
        </div>
        <div class="vt-panel" role="tabpanel" id="vt-p-polk" aria-labelledby="vt-t-polk" hidden>
          <h3>Polk County</h3>
          <p class="vt-lead">Landscape installs and lawn care for Davenport, Haines City and nearby communities.</p>
          <p class="vt-label">Cities we serve</p>
          <ul class="vt-cities"><li>Davenport</li><li>Haines City</li><li>Lakeland</li><li>Winter Haven</li></ul>
          <div class="vt-svc"><span>Landscape design &amp; installation</span><span>Pavers &amp; hardscapes</span><span>Sod &amp; lawn restoration</span><span>Lawn care plans</span></div>
        </div>
        <p class="vt-more">Not sure if we cover you? <a href="tel:+13213711673">Call 321-371-1673</a> or <a href="sms:+13213711673">send a text</a> with your ZIP code.</p>
      </div>

      <aside class="vt-est" aria-label="Free estimate">
        <p class="vt-label" style="margin:0">Free estimate</p>
        <h4>Book a free estimate in <span id="vt-est-name">Orange County</span></h4>
        <!-- EDIT THE OFFER BELOW. Remove this box after Dec 20. -->
        <div class="vt-offer"><strong>Book by Dec 20:</strong> free driveway pressure washing, mowing and edging after your project is complete.</div>
        <p class="vt-num">321-371-1673</p>
        <div class="vt-btns"><a class="vt-btn vt-gold" href="tel:+13213711673">Call now</a><a class="vt-btn" href="sms:+13213711673">Send a text</a></div>
        <small>Call or text. Tell us your city and what you want done.</small>
      </aside>
    </div>
  </div>
</section>`;

  function wire(root) {
    var tabs = [].slice.call(root.querySelectorAll('.vt-tab'));
    var strip = root.querySelector('.vt-tabs');
    function show(id, focus) {
      tabs.forEach(function (t) {
        var on = t.id === id;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        if (on) {
          document.getElementById('vt-est-name').textContent = t.getAttribute('data-county');
          strip.scrollLeft += t.getBoundingClientRect().left - strip.getBoundingClientRect().left - (strip.clientWidth - t.offsetWidth) / 2;
          if (focus) t.focus();
        }
      });
      [].slice.call(root.querySelectorAll('.vt-panel')).forEach(function (p) {
        p.hidden = ('vt-p-' + id.slice(5)) !== p.id;
      });
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { show(t.id); });
      t.addEventListener('keydown', function (e) {
        var n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : -1;
        if (n >= 0) { e.preventDefault(); n = (n + tabs.length) % tabs.length; show(tabs[n].id, true); }
      });
    });
  }

  function insert() {
    if (document.getElementById('vt-areas')) return true;
    var anchor = document.getElementById('contact');
    if (!anchor || !anchor.parentNode) return false;
    var tpl = document.createElement('template');
    tpl.innerHTML = HTML;
    var sec = tpl.content.firstElementChild;
    // The "Book by Dec 20" offer box disappears on its own once Dec 20 is over (midnight Florida time).
    if (Date.now() >= Date.parse('2026-12-21T00:00:00-05:00')) {
      var offer = sec.querySelector('.vt-offer');
      if (offer) offer.remove();
    }
    anchor.parentNode.insertBefore(sec, anchor);
    wire(sec);
    return true;
  }

  function start() {
    if (insert()) return;
    // The page is built by the site's main script; wait for the Contact section to appear.
    var obs = new MutationObserver(function () { if (insert()) obs.disconnect(); });
    obs.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
