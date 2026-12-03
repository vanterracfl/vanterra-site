// "Free estimate" section with the GoHighLevel "Free Estimate Request" form.
// Added to the page just above the Contact section (below Service areas) once the site has loaded.
(function () {
  var HTML = `<section id="estimate" aria-labelledby="ve-h">
  <div class="ve-wrap">
    <div>
      <p class="ve-eyebrow">Free estimate</p>
      <h2 id="ve-h">Tell us about your <em>property.</em></h2>
      <p class="ve-lead">Fill out the form and we'll get back to you to set up your free estimate: homes, commercial grounds and athletic fields.</p>
      <ul>
        <li>Free estimates</li>
        <li>Fully insured team</li>
        <li>Serving Central Florida &amp; the surrounding areas</li>
      </ul>
      <p class="ve-call">Rather talk? Call or text <a href="tel:+13213711673">321-371-1673</a>.</p>
    </div>
    <div class="ve-card">
      <iframe
        src="https://api.leadconnectorhq.com/widget/form/JaPoMK6gUdSFwvBvuDwT"
        style="width:100%;min-height:900px;border:none;border-radius:8px"
        id="inline-JaPoMK6gUdSFwvBvuDwT"
        data-layout="{'id':'INLINE'}"
        data-trigger-type="alwaysShow"
        data-trigger-value=""
        data-activation-type="alwaysActivated"
        data-activation-value=""
        data-deactivation-type="neverDeactivate"
        data-deactivation-value=""
        data-form-name="Free Estimate Request"
        data-height="900"
        data-layout-iframe-id="inline-JaPoMK6gUdSFwvBvuDwT"
        data-form-id="JaPoMK6gUdSFwvBvuDwT"
        title="Free Estimate Request">
      </iframe>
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
    // GoHighLevel's script sizes the form to fit its content.
    var s = document.createElement('script');
    s.src = 'https://link.msgsndr.com/js/form_embed.js';
    document.body.appendChild(s);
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
