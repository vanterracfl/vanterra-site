// "Free estimate" section: the full estimate quiz, built right into the page (no new link or tab).
// Steps: service, budget, visit time (real GoHighLevel calendar) or skip, contact details,
// then optional photos. Leads go to the GoHighLevel "Estimate Quiz - Lead Intake" workflow.
// Added just above the Contact section once the site has loaded.
(function () {
  // =====================================================================
  // CONFIG: edit this block only.
  // =====================================================================
  var CONFIG = {
    brand: 'AmeriGrass Luxury Landscapes',
    phone: '321-371-1673',
    privacyUrl: '/privacy',
    // GoHighLevel workflow "Estimate Quiz - Lead Intake" (Inbound Webhook trigger).
    leadWebhookUrl: 'https://services.leadconnectorhq.com/hooks/WUFJhYAs8PwFOBh8YR32/webhook-trigger/e8259784-7992-46d1-9b2b-c759d49dca56',
    // GoHighLevel "Free Estimate Visit" calendar (30 min, Mon to Sat, 8 am to 5 pm Eastern).
    calendarId: 'e3PETGSKr2rNrbXBugiX',
    // GoHighLevel "Project Photos" form (description + photo upload, both optional).
    photosFormUrl: 'https://api.leadconnectorhq.com/widget/form/K6xi3sos14qMP8IUpZOT',
    // Shown on the thank-you screen until the end date, then hidden automatically.
    offer: {
      text: 'Book by Dec 20 and get driveway pressure washing, mowing and edging free after your project is complete.',
      endsOn: '2026-12-20'
    }
  };

  var ARROW = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14M12 5l7 7-7 7"></path></svg>';
  var PHONE_ICON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>';
  var TICK = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><polyline points="20 6 9 17 4 12"></polyline></svg>';

  // Consent wording shown next to the checkboxes, and saved with every lead as proof of what they agreed to.
  var BIZ = 'AmeriGrass Luxury Landscapes';
  var SMS_TEXT = 'I agree to receive text messages from ' + BIZ + ' about my estimate, appointment and project at the phone number I provided. Message frequency varies. Msg &amp; data rates may apply. Reply STOP to opt out, HELP for help.';
  var SMS_MKT_TEXT = 'I agree to receive occasional offers and promotions by text from ' + BIZ + '. Message frequency varies. Msg &amp; data rates may apply. Reply STOP to opt out.';
  function plain(html) { return html.replace(/&amp;/g, '&'); }

  var CSS = [
    '#estimate .ve-card.aq{padding:32px 28px;display:block;text-align:left;align-items:stretch;font-family:Manrope,system-ui,sans-serif;color:#1a3627}',
    '#estimate .aq *{box-sizing:border-box}',
    '#estimate .aq [hidden]{display:none!important}',
    '#estimate .aq .aq-sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}',
    '#estimate .aq .aq-screen.aq-enter{animation:aqIn .25s ease both}',
    '@keyframes aqIn{from{opacity:0;transform:translateX(12px)}to{opacity:1;transform:none}}',
    '#estimate .aq button,#estimate .aq input{font:inherit;color:inherit}',
    '#estimate .aq :focus{outline:none}',
    '#estimate .aq :focus-visible{outline:2px solid #1a3627;outline-offset:2px}',
    '#estimate .aq [tabindex="-1"]:focus-visible{outline:none}',
    /* top bar */
    '#estimate .aq-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;min-height:30px}',
    '#estimate .aq-back{display:inline-flex;align-items:center;gap:4px;background:none;border:0;padding:6px 8px 6px 0;cursor:pointer;font-size:.85rem;font-weight:600;color:rgba(26,54,39,.72)}',
    '#estimate .aq-back:hover{color:#1a3627}',
    '#estimate .aq-step{margin-left:auto;font-size:.75rem;font-weight:600;color:rgba(26,54,39,.72);font-variant-numeric:tabular-nums}',
    '#estimate .aq-bar{height:6px;border-radius:999px;background:#ece6d8;overflow:hidden;margin-bottom:24px}',
    '#estimate .aq-bar>div{height:100%;width:0;background:#e2ad48;border-radius:999px;transition:width .3s ease}',
    /* headings */
    '#estimate .aq h3{margin:0 0 6px;font:400 1.6rem/1.2 Fraunces,Georgia,serif;color:#1a3627;letter-spacing:-.01em}',
    '#estimate .aq-help{margin:0;font-size:.95rem;line-height:1.5;color:rgba(26,54,39,.72)}',
    '#estimate .aq-almost{margin:0 0 6px;font-size:.7rem;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:#9a6a24}',
    /* options */
    '#estimate .aq-options{margin-top:18px;display:grid;gap:10px}',
    '#estimate .aq-opt{width:100%;min-height:54px;display:flex;align-items:center;gap:12px;padding:13px 16px;text-align:left;background:#fff;border:1.5px solid rgba(26,54,39,.28);border-radius:14px;cursor:pointer;font-size:.97rem;font-weight:600;line-height:1.3;color:#1a3627;transition:transform .15s ease,background .15s ease,border-color .15s ease}',
    '#estimate .aq-opt:hover{border-color:#1a3627;transform:scale(1.01)}',
    '#estimate .aq-opt:active{transform:scale(.98)}',
    '#estimate .aq-opt[aria-pressed="true"]{background:#f5f1e8;border-color:#1a3627}',
    '#estimate .aq-tick{margin-left:auto;width:20px;height:20px;flex-shrink:0;border-radius:50%;border:1.5px solid rgba(26,54,39,.35);display:grid;place-items:center;color:transparent}',
    '#estimate .aq-opt[aria-pressed="true"] .aq-tick{background:#1a3627;border-color:#1a3627;color:#fff}',
    /* buttons */
    '#estimate .aq-btn{width:100%;display:flex;align-items:center;justify-content:center;gap:10px;margin-top:16px;padding:15px 24px;border:0;border-radius:999px;cursor:pointer;text-decoration:none;background:#e2ad48;color:#10241a;font-size:1rem;font-weight:700;box-shadow:0 10px 24px -12px rgba(154,106,36,.7);transition:background .2s ease,transform .1s ease}',
    '#estimate .aq-btn:hover{background:#d39b33}',
    '#estimate .aq-btn:active{transform:scale(.98)}',
    '#estimate .aq-btn .aq-arrow{display:flex;transition:transform .2s ease}',
    '#estimate .aq-btn:hover .aq-arrow{transform:translateX(3px)}',
    '#estimate .aq-btn[disabled]{background:#f1ece1;color:rgba(26,54,39,.62);box-shadow:none;cursor:not-allowed;transform:none}',
    '#estimate .aq-btn[disabled] .aq-arrow{transform:none}',
    '#estimate .aq-ghost{background:#fff;color:#1a3627;border:1.5px solid rgba(26,54,39,.28);box-shadow:none;margin-top:12px}',
    '#estimate .aq-ghost:hover{background:#f5f1e8;border-color:#1a3627}',
    '#estimate .aq-fine{margin:14px 0 0;font-size:.78rem;line-height:1.5;color:rgba(26,54,39,.72);text-align:center}',
    '#estimate .aq-fine a{color:#1a3627;text-decoration:underline}',
    /* visit picker */
    '#estimate .aq-pick{margin:16px 0 6px;font-size:.7rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:rgba(26,54,39,.72)}',
    '#estimate .aq-days{display:flex;gap:8px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:4px;-webkit-overflow-scrolling:touch;scrollbar-width:thin}',
    '#estimate .aq-day{flex:0 0 66px;min-height:58px;display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 4px;scroll-snap-align:start;background:#fff;border:1.5px solid rgba(26,54,39,.28);border-radius:12px;cursor:pointer;color:#1a3627}',
    '#estimate .aq-day .dow,#estimate .aq-day .mon{font-size:.68rem;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:rgba(26,54,39,.6)}',
    '#estimate .aq-day .dnum{font-size:1rem;font-weight:800;line-height:1.1}',
    '#estimate .aq-times{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}',
    '#estimate .aq-time{min-height:38px;padding:6px 2px;background:#fff;border:1.5px solid rgba(26,54,39,.28);border-radius:10px;cursor:pointer;font-size:.82rem;font-weight:700;color:#1a3627;font-variant-numeric:tabular-nums}',
    '#estimate .aq-day:hover,#estimate .aq-time:hover{border-color:#1a3627}',
    '#estimate .aq-day[aria-pressed="true"],#estimate .aq-time[aria-pressed="true"]{background:#1a3627;border-color:#1a3627;color:#fbf9f4}',
    '#estimate .aq-day[aria-pressed="true"] .dow,#estimate .aq-day[aria-pressed="true"] .mon{color:#e2ad48}',
    '#estimate .aq-status{margin:12px 0 0;font-size:.85rem;line-height:1.5;color:rgba(26,54,39,.72);text-align:center}',
    '#estimate .aq-status:empty{display:none}',
    '#estimate .aq-chosen{margin:12px 0 4px;padding:10px 14px;border-radius:12px;background:#f5f1e8;border:1px solid rgba(226,173,72,.6);font-size:.9rem;font-weight:600;line-height:1.4;color:#1a3627;text-align:center}',
    '#estimate .aq-chosen button{background:none;border:0;padding:0 0 0 6px;cursor:pointer;font-weight:600;color:#9a6a24;text-decoration:underline}',
    /* contact form */
    '#estimate .aq form{margin-top:16px}',
    '#estimate .aq-field{margin-bottom:12px}',
    '#estimate .aq-field label{display:block;font-size:.82rem;font-weight:600;color:#1a3627;margin-bottom:5px}',
    '#estimate .aq-field label span{font-weight:500;color:rgba(26,54,39,.6)}',
    '#estimate .aq-field input{width:100%;height:48px;padding:0 14px;border:1.5px solid rgba(26,54,39,.28);border-radius:12px;background:#fff;font-size:16px}',
    '#estimate .aq-field input:focus-visible{outline:2px solid #1a3627;outline-offset:1px;border-color:#1a3627}',
    '#estimate .aq-field input[aria-invalid="true"]{border-color:#B42318}',
    '#estimate .aq-err{display:block;margin-top:5px;font-size:.75rem;font-weight:500;color:#B42318}',
    '#estimate .aq-err:empty{display:none}',
    '#estimate .aq-row{display:grid;grid-template-columns:1fr 1fr;gap:10px}',
    '#estimate .aq-consent{margin:6px 0 0;display:grid;gap:10px}',
    '#estimate .aq-check{display:flex;gap:10px;align-items:flex-start;font-size:.78rem;line-height:1.45;color:rgba(26,54,39,.85);cursor:pointer}',
    '#estimate .aq-check input{flex:none;width:18px;height:18px;margin:1px 0 0;accent-color:#1a3627;cursor:pointer}',
    '#estimate .aq-check a{color:#1a3627;text-decoration:underline}',
    '#estimate .aq-check b{font-weight:700;color:#1a3627}',
    '#estimate .aq-check.aq-bad{color:#B42318}',
    '#estimate .aq-photo{margin-top:16px;border:1.5px solid rgba(26,54,39,.2);border-radius:14px;overflow:hidden;background:#fff}',
    '#estimate .aq-photo iframe{display:block;width:100%;height:610px;border:0}',
    /* thank-you */
    '#estimate .aq-done-icon{width:52px;height:52px;border-radius:50%;margin:0 auto 18px;display:grid;place-items:center;background:#f5f1e8;border:1px solid rgba(226,173,72,.6);color:#1a3627}',
    '#estimate .aq-done h3,#estimate .aq-summary{text-align:center}',
    '#estimate .aq-summary{margin:0 0 20px;font-size:.97rem;line-height:1.6;color:rgba(26,54,39,.72)}',
    '#estimate .aq-offer{margin:0 0 20px;padding:12px 14px;border-radius:12px;background:#f5f1e8;border:1px solid rgba(226,173,72,.6);font-size:.85rem;font-weight:600;line-height:1.45;color:#1a3627;text-align:center}',
    '#estimate .aq-next{list-style:none;margin:0;padding:18px;display:grid;gap:12px;background:#faf8f3;border:1px solid rgba(26,54,39,.1);border-radius:14px}',
    '#estimate .aq-next li{display:flex;gap:12px;align-items:flex-start;font-size:.92rem;line-height:1.4}',
    '#estimate .aq-next li::before{display:none}',
    '#estimate .aq-next .n{width:22px;flex-shrink:0;font-size:.75rem;font-weight:700;color:#9a6a24;margin-top:2px}',
    '#estimate .aq-notice{margin:14px 0 0;font-size:.85rem;line-height:1.5;color:#B42318;text-align:center}',
    '#estimate .aq-trust{margin:16px 0 0;font-size:.8rem;line-height:1.5;color:rgba(26,54,39,.72);text-align:center}',
    '@media (max-width:900px){#estimate .ve-card.aq{padding:24px 16px}#estimate .aq h3{font-size:1.4rem}}',
    '@media (max-width:420px){#estimate .aq-row{grid-template-columns:1fr}}',
    '@media (prefers-reduced-motion:reduce){#estimate .aq *{animation-duration:.01ms!important;transition-duration:.01ms!important}}'
  ].join('\n');

  var HTML = '<section id="estimate" aria-labelledby="ve-h">\n' +
'  <div class="ve-wrap">\n' +
'    <div>\n' +
'      <p class="ve-eyebrow">Free estimate</p>\n' +
'      <h2 id="ve-h">Tell us about your <em>property.</em></h2>\n' +
'      <p class="ve-lead">Answer a few quick questions, pick a time for your free visit, and add photos if you like. It takes about 60 seconds.</p>\n' +
'      <ul>\n' +
'        <li>Free estimates</li>\n' +
'        <li>Fully insured team</li>\n' +
'        <li>3-year warranty on plants, rocks and palms</li>\n' +
'        <li>Serving Central Florida &amp; the surrounding areas</li>\n' +
'      </ul>\n' +
'      <p class="ve-call">Rather talk? Call or text <a href="tel:+13213711673">321-371-1673</a>.</p>\n' +
'    </div>\n' +
'    <div class="ve-card aq" id="aq-root">\n' +
'      <p class="aq-sr" id="aq-live" aria-live="polite"></p>\n' +
'\n' +
'      <div id="aq-quiz">\n' +
'        <div class="aq-top">\n' +
'          <button type="button" class="aq-back" id="aq-back" hidden><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M15 18l-6-6 6-6"></path></svg>Back</button>\n' +
'          <span class="aq-step" id="aq-step">Step 1 of 4</span>\n' +
'        </div>\n' +
'        <div class="aq-bar" role="progressbar" aria-label="Progress" aria-valuemin="0" aria-valuemax="4" aria-valuenow="1" id="aq-bar"><div id="aq-bar-fill"></div></div>\n' +
'\n' +
'        <div id="aq-q" class="aq-screen">\n' +
'          <h3 id="aq-q-title" tabindex="-1"></h3>\n' +
'          <p class="aq-help" id="aq-q-help" hidden></p>\n' +
'          <div class="aq-options" id="aq-options" role="group" aria-labelledby="aq-q-title"></div>\n' +
'          <button type="button" class="aq-btn aq-ghost" id="aq-quick">' + PHONE_ICON + '<span>Rather talk first? We\'ll call you</span></button>\n' +
'        </div>\n' +
'\n' +
'        <div id="aq-book" class="aq-screen" hidden>\n' +
'          <h3 id="aq-book-title" tabindex="-1">When should we come out?</h3>\n' +
'          <p class="aq-help">A free 30-minute visit at your property. Pick a day, then a time.</p>\n' +
'          <p class="aq-pick">Day</p>\n' +
'          <div class="aq-days" id="aq-days" role="group" aria-label="Choose a day"></div>\n' +
'          <p class="aq-pick" id="aq-times-label" hidden>Time (Eastern)</p>\n' +
'          <div class="aq-times" id="aq-times" role="group" aria-labelledby="aq-times-label"></div>\n' +
'          <p class="aq-status" id="aq-slot-status" aria-live="polite">Loading open times&#x2026;</p>\n' +
'          <button type="button" class="aq-btn" id="aq-book-next" disabled><span>Continue</span><span class="aq-arrow">' + ARROW + '</span></button>\n' +
'          <button type="button" class="aq-btn aq-ghost" id="aq-book-skip">' + PHONE_ICON + '<span>No time yet? We\'ll call you</span></button>\n' +
'        </div>\n' +
'\n' +
'        <div id="aq-contact" class="aq-screen" hidden>\n' +
'          <p class="aq-almost">You\'re almost done</p>\n' +
'          <h3 id="aq-contact-title" tabindex="-1">Where should we send your estimate?</h3>\n' +
'          <p class="aq-chosen" id="aq-chosen" hidden></p>\n' +
'          <p class="aq-help" id="aq-contact-help">So we can confirm your visit and send your estimate.</p>\n' +
'          <form id="aq-form" novalidate>\n' +
'            <div class="aq-row">\n' +
'              <div class="aq-field"><label for="aq-f-name">First name</label><input id="aq-f-name" name="firstName" type="text" autocomplete="given-name" required aria-describedby="aq-e-name"><span class="aq-err" id="aq-e-name"></span></div>\n' +
'              <div class="aq-field"><label for="aq-f-last">Last name <span>(optional)</span></label><input id="aq-f-last" name="lastName" type="text" autocomplete="family-name"></div>\n' +
'            </div>\n' +
'            <div class="aq-row">\n' +
'              <div class="aq-field"><label for="aq-f-phone">Phone</label><input id="aq-f-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="(321) 555-0123" required aria-describedby="aq-e-phone"><span class="aq-err" id="aq-e-phone"></span></div>\n' +
'              <div class="aq-field"><label for="aq-f-zip">ZIP code</label><input id="aq-f-zip" name="zip" type="text" inputmode="numeric" autocomplete="postal-code" maxlength="5" required aria-describedby="aq-e-zip"><span class="aq-err" id="aq-e-zip"></span></div>\n' +
'            </div>\n' +
'            <div class="aq-field"><label for="aq-f-email">Email <span>(optional)</span></label><input id="aq-f-email" name="email" type="email" inputmode="email" autocomplete="email" aria-describedby="aq-e-email"><span class="aq-err" id="aq-e-email"></span></div>\n' +
'            <div class="aq-consent">\n' +
'              <label class="aq-check" id="aq-terms-wrap"><input type="checkbox" id="aq-terms" required aria-describedby="aq-e-terms"><span><b>Required:</b> I agree to the <a href="/terms" target="_blank" rel="noopener">Terms &amp; Conditions</a> and <a href="/privacy" target="_blank" rel="noopener">Privacy Policy</a>.</span></label>\n' +
'              <span class="aq-err" id="aq-e-terms"></span>\n' +
'              <label class="aq-check"><input type="checkbox" id="aq-sms"><span>' + SMS_TEXT + '</span></label>\n' +
'              <label class="aq-check"><input type="checkbox" id="aq-sms-mkt"><span>' + SMS_MKT_TEXT + '</span></label>\n' +
'            </div>\n' +
'            <button type="submit" class="aq-btn" id="aq-submit"><span id="aq-submit-text">Continue</span><span class="aq-arrow">' + ARROW + '</span></button>\n' +
'            <p class="aq-fine">Text consent is optional and is not a condition of purchase. By submitting, you ask us to contact you about this estimate. <a href="/privacy" id="aq-privacy" target="_blank" rel="noopener">Privacy policy</a></p>\n' +
'          </form>\n' +
'        </div>\n' +
'\n' +
'        <div id="aq-photos" class="aq-screen" hidden>\n' +
'          <p class="aq-almost">Optional</p>\n' +
'          <h3 id="aq-photos-title" tabindex="-1">Want to show us your space?</h3>\n' +
'          <p class="aq-help">Your request is in. Add a few photos or a short note so we come prepared. Totally optional.</p>\n' +
'          <div class="aq-photo"><iframe id="aq-photos-frame" title="Project photos and description (optional)" loading="lazy"></iframe></div>\n' +
'          <button type="button" class="aq-btn aq-ghost" id="aq-photos-skip"><span>Skip photos and finish</span></button>\n' +
'        </div>\n' +
'      </div>\n' +
'\n' +
'      <div id="aq-done" class="aq-screen aq-done" hidden>\n' +
'        <div class="aq-done-icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" focusable="false"><polyline points="20 6 9 17 4 12"></polyline></svg></div>\n' +
'        <h3 id="aq-done-title" tabindex="-1">You\'re all set.</h3>\n' +
'        <p class="aq-summary" id="aq-summary"></p>\n' +
'        <p class="aq-offer" id="aq-offer" hidden></p>\n' +
'        <ol class="aq-next">\n' +
'          <li><span class="n">01</span><span>We review your answers.</span></li>\n' +
'          <li><span class="n">02</span><span id="aq-next-call">We call you within one business day to set a time for your visit.</span></li>\n' +
'          <li><span class="n">03</span><span>You get a free on-site estimate, with options for your budget.</span></li>\n' +
'        </ol>\n' +
'        <a class="aq-btn" id="aq-call" href="tel:+13213711673">' + PHONE_ICON + '<span id="aq-call-text">Call us now</span></a>\n' +
'        <p class="aq-notice" id="aq-send-error" hidden></p>\n' +
'      </div>\n' +
'\n' +
'      <p class="aq-trust">Free &#xB7; No obligation &#xB7; Homes, businesses and HOAs</p>\n' +
'    </div>\n' +
'  </div>\n' +
'</section>';

  // =====================================================================
  // Quiz setup
  // =====================================================================
  var BUDGET_MONTHLY = ['Not sure yet', 'Under $150 a month', '$150 to $300 a month', '$300 to $600 a month', '$600+ a month'];
  var BUDGET_PROJECT = ['Not sure yet', 'Under $2,500', '$2,500 to $5,000', '$5,000 to $15,000', '$15,000 or more'];
  var answers = {};
  var QUESTIONS = [
    { key: 'service', title: 'What do you need help with?',
      options: ['Lawn care and maintenance', 'New landscaping (sod, rock, mulch, plants)', 'Pavers, patios and walls', 'Trees and palms', 'Irrigation or lighting', 'Not sure yet, I need ideas'] },
    { key: 'budget', title: 'What budget are you working with?',
      help: 'A rough range is fine, or pick Not sure yet.',
      options: function () { return answers.service === 'Lawn care and maintenance' ? BUDGET_MONTHLY : BUDGET_PROJECT; } }
  ];
  var BOOK_STEP = QUESTIONS.length;
  var CONTACT_STEP = QUESTIONS.length + 1;
  var PHOTOS_STEP = QUESTIONS.length + 2;
  var TOTAL_STEPS = QUESTIONS.length + 2; // the optional photos screen is not counted
  var STEP_NAMES = ['1 Service', '2 Budget', '3 Visit time', '4 Contact', '5 Photos (optional)'];
  var TZ = 'America/New_York';

  var step = 0, quickCall = false, slots = null, pickedDay = null, pickedSlot = null;
  var pendingContact = null, leadSent = false, lastLead = null, sendOk = true, finished = false;
  var seenSteps = {};
  var root, reduceMotion;

  function $(id) { return document.getElementById('aq-' + id); }
  function px(kind, name, params) { try { if (window.fbq) window.fbq(kind, name, params || {}); } catch (e) {} }

  function show(el) {
    el.hidden = false;
    el.classList.remove('aq-enter');
    void el.offsetWidth; // restart animation
    el.classList.add('aq-enter');
  }
  // Keep the visitor on the quiz card: scroll it into view only when its top is off screen.
  function focusHeading(el) {
    requestAnimationFrame(function () {
      el.focus({ preventScroll: true });
      var r = root.getBoundingClientRect();
      if (r.top < 0 || r.top > window.innerHeight * 0.6) {
        window.scrollTo({ top: window.pageYOffset + r.top - 90, behavior: reduceMotion ? 'auto' : 'smooth' });
      }
    });
  }
  function announce(msg) { $('live').textContent = ''; setTimeout(function () { $('live').textContent = msg; }, 50); }

  // =====================================================================
  // Rendering
  // =====================================================================
  function render(moveFocus) {
    var n = Math.min(step + 1, TOTAL_STEPS);
    if (!seenSteps[step]) {
      seenSteps[step] = true;
      px('trackCustom', 'EstimateStep', { step: step + 1, step_name: STEP_NAMES[step] || String(step + 1), service: answers.service || '' });
    }
    $('step').textContent = step === PHOTOS_STEP ? 'Optional' : (quickCall && step === CONTACT_STEP) ? 'Last step' : 'Step ' + n + ' of ' + TOTAL_STEPS;
    $('bar').setAttribute('aria-valuenow', String(n));
    $('bar-fill').style.width = (n / TOTAL_STEPS) * 100 + '%';
    $('back').hidden = step === 0 || step === PHOTOS_STEP; // the request is already sent on the photos step

    $('q').hidden = true; $('book').hidden = true; $('contact').hidden = true; $('photos').hidden = true;

    var heading;
    if (step === PHOTOS_STEP) {
      var c = pendingContact;
      var src = CONFIG.photosFormUrl + '?first_name=' + encodeURIComponent(c.firstName) + '&last_name=' + encodeURIComponent(c.lastName) + '&email=' + encodeURIComponent(c.email);
      if ($('photos-frame').getAttribute('src') !== src) $('photos-frame').setAttribute('src', src);
      $('photos-skip').disabled = false;
      show($('photos'));
      heading = $('photos-title');
      announce('Your request is sent. Optional: show us your space.');
    } else if (step < QUESTIONS.length) {
      var q = QUESTIONS[step];
      var opts = typeof q.options === 'function' ? q.options() : q.options;
      $('q-title').textContent = q.title;
      $('q-help').hidden = !q.help;
      $('q-help').textContent = q.help || '';
      $('quick').hidden = step !== 0;
      $('options').innerHTML = '';
      opts.forEach(function (label) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'aq-opt';
        b.setAttribute('aria-pressed', String(answers[q.key] === label));
        b.innerHTML = '<span></span><span class="aq-tick">' + TICK + '</span>';
        b.firstChild.textContent = label;
        b.addEventListener('click', function () { choose(q.key, label, b); });
        $('options').appendChild(b);
      });
      show($('q'));
      heading = $('q-title');
      announce('Step ' + n + ' of ' + TOTAL_STEPS + '. ' + q.title);
    } else if (step === BOOK_STEP) {
      show($('book'));
      heading = $('book-title');
      announce('Step ' + n + ' of ' + TOTAL_STEPS + '. When should we come out?');
      loadSlots();
    } else {
      $('submit').disabled = false;
      if (pickedSlot) {
        $('chosen').innerHTML = '';
        $('chosen').append('Your visit: ' + slotLabel(pickedSlot));
        var change = document.createElement('button');
        change.type = 'button'; change.textContent = 'Change';
        change.addEventListener('click', function () { step = BOOK_STEP; render(true); });
        $('chosen').appendChild(change);
        $('chosen').hidden = false;
        $('contact-help').textContent = 'We use this to confirm your visit and send your estimate.';
      } else {
        $('chosen').hidden = true;
        $('contact-help').textContent = 'We call you within one business day to set up your free visit.';
      }
      $('submit-text').textContent = pickedSlot ? 'Book my free visit' : quickCall ? 'Call me' : 'Get my free estimate';
      show($('contact'));
      heading = $('contact-title');
      announce('Step ' + n + ' of ' + TOTAL_STEPS + '. Where should we send your estimate?');
    }
    if (moveFocus && heading) focusHeading(heading);
  }

  function choose(key, label, btn) {
    // A new service can change which budget list applies, so clear an old budget.
    if (key === 'service' && answers.service !== label) delete answers.budget;
    if (step === 0 && !seenSteps.start) { seenSteps.start = true; px('trackCustom', 'EstimateStart'); }
    quickCall = false;
    answers[key] = label;
    $('options').querySelectorAll('.aq-opt').forEach(function (o) { o.setAttribute('aria-pressed', String(o === btn)); });
    setTimeout(function () { step += 1; render(true); }, reduceMotion ? 0 : 250); // auto-advance
  }

  // =====================================================================
  // Visit picker: open times straight from the GoHighLevel calendar
  // =====================================================================
  function fmt(iso, opts) {
    var o = { timeZone: TZ };
    for (var k in opts) o[k] = opts[k];
    return new Intl.DateTimeFormat('en-US', o).format(new Date(iso));
  }
  function slotLabel(iso) {
    return fmt(iso, { weekday: 'long', month: 'short', day: 'numeric' }) + ' at ' + fmt(iso, { hour: 'numeric', minute: '2-digit' });
  }
  // "12-05-2026 09:00 AM": the start-time format the GoHighLevel "Book Appointment" workflow action reads.
  function slotForWorkflow(iso) {
    var p = {};
    new Intl.DateTimeFormat('en-US', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: true })
      .formatToParts(new Date(iso)).forEach(function (x) { p[x.type] = x.value; });
    return p.month + '-' + p.day + '-' + p.year + ' ' + p.hour + ':' + p.minute + ' ' + p.dayPeriod;
  }

  function loadSlots() {
    if (slots) { drawDays(); return; }
    $('slot-status').textContent = 'Loading open times\u2026';
    var start = Date.now();
    var end = start + 21 * 86400000;
    var url = 'https://backend.leadconnectorhq.com/calendars/' + CONFIG.calendarId + '/free-slots?startDate=' + start + '&endDate=' + end + '&timezone=' + encodeURIComponent(TZ) + '&sendSeatsPerSlot=false&duration=30';
    fetch(url).then(function (res) {
      if (!res.ok) throw new Error(String(res.status));
      return res.json();
    }).then(function (data) {
      slots = {};
      // No same-day visits: only tomorrow onward (Florida time), and never past times.
      var today = new Intl.DateTimeFormat('en-CA', { timeZone: TZ }).format(new Date());
      Object.keys(data).filter(function (k) { return /^\d{4}-\d{2}-\d{2}$/.test(k) && k > today; }).sort().forEach(function (day) {
        var list = ((data[day] && data[day].slots) || []).filter(function (s) { return new Date(s).getTime() > Date.now() + 2 * 3600000; });
        if (list.length) slots[day] = list;
      });
      if (!Object.keys(slots).length) throw new Error('no slots');
      drawDays();
    }).catch(function () {
      slots = null;
      $('days').innerHTML = '';
      $('times').innerHTML = '';
      $('times-label').hidden = true;
      $('slot-status').textContent = "We couldn't load open times right now. Tap \u201cWe'll call you\u201d and we'll set one up.";
    });
  }

  function drawDays() {
    $('slot-status').textContent = '';
    $('days').innerHTML = '';
    var days = Object.keys(slots).slice(0, 8);
    if (!pickedDay || !slots[pickedDay]) pickedDay = days[0];
    days.forEach(function (day) {
      var iso = slots[day][0];
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'aq-day';
      b.setAttribute('aria-pressed', String(day === pickedDay));
      b.innerHTML = '<span class="dow"></span><span class="dnum"></span><span class="mon"></span>';
      b.children[0].textContent = fmt(iso, { weekday: 'short' });
      b.children[1].textContent = fmt(iso, { day: 'numeric' });
      b.children[2].textContent = fmt(iso, { month: 'short' });
      b.setAttribute('aria-label', fmt(iso, { weekday: 'long', month: 'long', day: 'numeric' }));
      b.addEventListener('click', function () { pickedDay = day; drawDays(); });
      $('days').appendChild(b);
    });
    drawTimes();
  }

  function drawTimes() {
    $('times').innerHTML = '';
    $('times-label').hidden = false;
    var list = slots[pickedDay] || [];
    if (pickedSlot && list.indexOf(pickedSlot) < 0) pickedSlot = null;
    list.forEach(function (iso) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'aq-time';
      b.textContent = fmt(iso, { hour: 'numeric', minute: '2-digit' });
      b.setAttribute('aria-pressed', String(iso === pickedSlot));
      b.addEventListener('click', function () {
        pickedSlot = iso;
        $('times').querySelectorAll('.aq-time').forEach(function (t) { t.setAttribute('aria-pressed', String(t === b)); });
        $('book-next').disabled = false;
        announce(slotLabel(iso) + ' selected.');
      });
      $('times').appendChild(b);
    });
    $('book-next').disabled = !pickedSlot;
  }

  // =====================================================================
  // Contact form and sending the lead
  // =====================================================================
  function digits(s) { return s.replace(/\D/g, ''); }
  function setError(input, errId, msg) {
    if ($(errId)) $(errId).textContent = msg;
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    return !msg;
  }
  function validate() {
    var name = $('f-name'), last = $('f-last'), phone = $('f-phone'), zip = $('f-zip'), email = $('f-email');
    var phoneDigits = digits(phone.value);
    if (phoneDigits.length === 11 && phoneDigits.charAt(0) === '1') phoneDigits = phoneDigits.slice(1);
    var emailVal = email.value.trim();
    var fields = [name, phone, zip, email];
    var checks = [
      setError(name, 'e-name', name.value.trim() ? '' : 'Please enter your first name.'),
      setError(phone, 'e-phone', phoneDigits.length === 10 ? '' : 'Please enter a 10-digit phone number.'),
      setError(zip, 'e-zip', /^\d{5}$/.test(zip.value.trim()) ? '' : 'Please enter a 5-digit ZIP code.'),
      setError(email, 'e-email', !emailVal || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal) ? '' : 'Please check your email address.')
    ];
    var terms = $('terms');
    fields.push(terms);
    checks.push(setError(terms, 'e-terms', terms.checked ? '' : 'Please agree to the Terms & Conditions and Privacy Policy to continue.'));
    $('terms-wrap').classList.toggle('aq-bad', !terms.checked);
    var firstBad = null;
    for (var i = 0; i < fields.length; i++) { if (!checks[i]) { firstBad = fields[i]; break; } }
    if (firstBad) { firstBad.focus(); return null; }
    return {
      firstName: name.value.trim(), lastName: last.value.trim(), phone: phoneDigits, zip: zip.value.trim(), email: emailVal,
      termsAccepted: 'yes',
      smsConsent: $('sms').checked ? 'yes' : 'no',
      smsMarketingConsent: $('sms-mkt').checked ? 'yes' : 'no',
      smsConsentText: $('sms').checked ? plain(SMS_TEXT) : '',
      smsMarketingConsentText: $('sms-mkt').checked ? plain(SMS_MKT_TEXT) : '',
      consentAt: new Date().toISOString()
    };
  }

  function buildSummary() {
    var service = (!answers.service || answers.service === 'Not sure yet, I need ideas') ? 'landscaping' : answers.service.replace(/ \(.*\)$/, '').toLowerCase();
    var budget = (!answers.budget || answers.budget === 'Not sure yet') ? 'budget to be discussed' : answers.budget;
    return 'A ' + service + ' project, ' + budget + '.';
  }

  function utmParams() {
    var out = {};
    new URLSearchParams(location.search).forEach(function (v, k) { if (k.indexOf('utm_') === 0 || k === 'fbclid') out[k] = v; });
    return out;
  }

  function sendLead(lead) {
    return fetch(CONFIG.leadWebhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(lead)
    }).then(function (res) { return res.ok; }).catch(function () { return false; });
  }

  // Sends the lead once: saves it in GoHighLevel and books the visit if they picked a time.
  function submitLead() {
    if (leadSent || !pendingContact) return Promise.resolve();
    leadSent = true;
    var lead = {};
    var k;
    for (k in pendingContact) lead[k] = pendingContact[k];
    for (k in answers) lead[k] = answers[k];
    lead.summary = buildSummary();
    lead.photosSent = 'offered';
    lead.appointmentStart = pickedSlot ? slotForWorkflow(pickedSlot) : '';
    lead.appointmentIso = pickedSlot || '';
    lead.appointmentLabel = pickedSlot ? slotLabel(pickedSlot) : '';
    lead.wantsVisit = pickedSlot ? 'yes' : 'no';
    lead.brand = CONFIG.brand;
    lead.source = 'estimate-quiz';
    lead.pageUrl = location.href;
    lead.submittedAt = new Date().toISOString();
    var utm = utmParams();
    for (k in utm) lead[k] = utm[k];
    return sendLead(lead).then(function (ok) {
      sendOk = ok;
      lastLead = lead;
      if (ok) {
        // Conversion: GA4 generate_lead + Meta standard Lead (see analytics.js).
        if (window.agTrack) window.agTrack('generate_lead', { form_name: 'estimate_quiz', content_name: 'Free estimate', service: answers.service || '' }, 'Lead');
        else px('track', 'Lead', { content_name: 'Free estimate', service: answers.service || '' });
      }
      if (ok && pickedSlot) px('track', 'Schedule', { content_name: 'Free estimate visit', service: answers.service || '' });
    });
  }

  function finishOnce() {
    if (finished) return;
    finished = true;
    $('photos-skip').disabled = true;
    finish(!pickedSlot);
  }

  function finish(skipped) {
    var firstName = lastLead ? lastLead.firstName : '';
    $('done-title').textContent = firstName ? "You're all set, " + firstName + '.' : "You're all set.";
    $('summary').textContent = buildSummary();
    $('next-call').textContent = skipped
      ? 'We call you within one business day to set a time for your visit.'
      : 'Your free visit is booked for ' + slotLabel(pickedSlot) + '. A confirmation email is on its way.';
    var offerEnd = new Date(CONFIG.offer.endsOn + 'T23:59:59');
    if (CONFIG.offer.text && new Date() <= offerEnd) {
      $('offer').textContent = CONFIG.offer.text;
      $('offer').hidden = false;
    }
    if (!sendOk) {
      $('send-error').textContent = "We couldn't send your request just now. Please call us at " + CONFIG.phone + " so we don't miss you.";
      $('send-error').hidden = false;
    }
    $('quiz').hidden = true;
    show($('done'));
    focusHeading($('done-title'));
  }

  // =====================================================================
  // Wiring
  // =====================================================================
  function wire() {
    root = $('root');
    reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    $('quick').addEventListener('click', function () {
      if (!seenSteps.quick) { seenSteps.quick = true; px('trackCustom', 'EstimateQuickCall'); }
      quickCall = true;
      pickedSlot = null;
      answers.timeline = 'Wants a call';
      step = CONTACT_STEP;
      render(true);
    });
    $('back').addEventListener('click', function () {
      if (quickCall && step === CONTACT_STEP) { quickCall = false; step = 0; } else { step -= 1; }
      render(true);
    });
    $('book-next').addEventListener('click', function () { if (!pickedSlot) return; answers.timeline = 'Booked a visit'; step = CONTACT_STEP; render(true); });
    $('book-skip').addEventListener('click', function () { pickedSlot = null; answers.timeline = 'Wants a call'; step = CONTACT_STEP; render(true); });

    $('form').addEventListener('submit', function (e) {
      e.preventDefault();
      if (leadSent) { step = PHOTOS_STEP; render(true); return; }
      var contact = validate();
      if (!contact) return;
      pendingContact = contact;
      $('submit').disabled = true;
      $('submit-text').textContent = 'Sending\u2026';
      submitLead().then(function () { step = PHOTOS_STEP; render(true); });
    });

    $('photos-skip').addEventListener('click', finishOnce);
    // The GoHighLevel photos form tells this page when it was submitted.
    window.addEventListener('message', function (e) {
      if (step !== PHOTOS_STEP || finished) return;
      if (!/^https:\/\/([a-z0-9-]+\.)*leadconnectorhq\.com$/.test(e.origin)) return;
      var d = e.data;
      if (typeof d === 'string') { try { d = JSON.parse(d); } catch (err) { return; } }
      if (!Array.isArray(d) || d[0] !== 'set-sticky-contacts' || d[1] !== '_ud') return;
      px('trackCustom', 'EstimatePhotos');
      setTimeout(finishOnce, 600); // let their thank-you message show for a moment
    });

    $('privacy').href = CONFIG.privacyUrl;
    $('terms').addEventListener('change', function () { if (this.checked) { setError(this, 'e-terms', ''); $('terms-wrap').classList.remove('aq-bad'); } });
    $('call').href = 'tel:+1' + digits(CONFIG.phone);
    $('call-text').textContent = 'Call us now: ' + CONFIG.phone;

    render(false);
  }

  // Every "free estimate" / "request a proposal" link on the site stays on this page and scrolls to the quiz.
  var OLD_LINK = /^\/estimate\/?$/;
  function fixLinks() {
    var links = document.querySelectorAll('a[href]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      if (OLD_LINK.test(a.getAttribute('href') || '')) {
        a.setAttribute('href', '#estimate');
        a.removeAttribute('target');
      }
    }
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (!OLD_LINK.test(href) && href !== '#estimate') return;
    var sec = document.getElementById('estimate');
    if (!sec) return;
    e.preventDefault();
    if (a.hasAttribute('target')) a.removeAttribute('target');
    sec.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    if (history.replaceState) history.replaceState(null, '', '#estimate');
  }, true);

  function insert() {
    if (document.getElementById('estimate')) return true;
    var anchor = document.getElementById('contact');
    if (!anchor || !anchor.parentNode) return false;
    var style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);
    var tpl = document.createElement('template');
    tpl.innerHTML = HTML;
    anchor.parentNode.insertBefore(tpl.content.firstElementChild, anchor);
    wire();
    // If someone opened the page at /#estimate, jump there now that it exists.
    if (location.hash === '#estimate') document.getElementById('estimate').scrollIntoView();
    return true;
  }

  function start() {
    fixLinks();
    var done = insert();
    // The site renders its sections with JavaScript, so keep fixing links as they appear.
    var obs = new MutationObserver(function () { fixLinks(); if (!done) done = insert(); });
    obs.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
