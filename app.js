/* The One-Agent Enterprise — sales site script.
   Language switcher + "How it works" builder demo (live sample block)
   + copy buttons. No dependencies, no tracking, no storage: demo
   details stay in the browser and are never sent anywhere.
   Works on any static host. */
(function () {
  var LANGS = ["en", "es", "fr", "pt", "it"];
  var root = document.documentElement;

  var COPIED = {
    en: "Copied", es: "Copiado", fr: "Copié", pt: "Copiado", it: "Copiato"
  };

  /* Per-language page title + meta description, updated on switch so the
     browser tab and the page description follow the active language. */
  var TITLES = {
    en: "The One-Agent Enterprise — Set up an AI agent to run your enterprises",
    es: "The One-Agent Enterprise — Configura un agente de IA para dirigir tus empresas",
    fr: "The One-Agent Enterprise — Configurez un agent IA pour diriger vos entreprises",
    pt: "The One-Agent Enterprise — Configure um agente de IA para dirigir as suas empresas",
    it: "The One-Agent Enterprise — Configura un agente IA per gestire le tue aziende"
  };
  var DESCRIPTIONS = {
    en: "A complete playbook for setting up an AI agent to run your enterprises with as much automation as possible — eighteen sections, five languages, protocols and templates included.",
    es: "Un manual completo para configurar un agente de IA que dirija tus empresas con la mayor automatización posible — dieciocho secciones, cinco idiomas, protocolos y plantillas incluidos.",
    fr: "Un manuel complet pour configurer un agent IA qui dirige vos entreprises avec autant d'automatisation que possible — dix-huit sections, cinq langues, protocoles et modèles inclus.",
    pt: "Um manual completo para configurar um agente de IA que dirija as suas empresas com o máximo de automatização possível — dezoito secções, cinco idiomas, protocolos e modelos incluídos.",
    it: "Un manuale completo per configurare un agente IA che gestisca le tue aziende con la massima automazione possibile — diciotto sezioni, cinque lingue, protocolli e modelli inclusi."
  };

  function setLang(lang) {
    if (LANGS.indexOf(lang) === -1) lang = "en";
    root.setAttribute("data-active-lang", lang);
    root.setAttribute("lang", lang);
    var PT = window.PAGE_TITLES || {}, PD = window.PAGE_DESCRIPTIONS || {};
    document.title = PT[lang] || TITLES[lang] || TITLES.en;
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", PD[lang] || DESCRIPTIONS[lang] || DESCRIPTIONS.en);
    var buttons = document.querySelectorAll(".lang-switcher button");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].classList.toggle("active", buttons[i].getAttribute("data-set-lang") === lang);
      buttons[i].setAttribute("aria-pressed", buttons[i].getAttribute("data-set-lang") === lang ? "true" : "false");
    }
  }

  /* Builder demo: every .builder-token span with a matching data-token
     takes the field value; an empty field restores {{TOKEN}}. */
  function applyDemo() {
    var fields = document.querySelectorAll("[data-demo-field]");
    for (var i = 0; i < fields.length; i++) {
      var token = fields[i].getAttribute("data-demo-field");
      var value = fields[i].value.replace(/^\s+|\s+$/g, "");
      var spans = document.querySelectorAll('.builder-token[data-token="' + token + '"]');
      for (var j = 0; j < spans.length; j++) {
        spans[j].textContent = value || "{{" + token + "}}";
      }
    }
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "absolute";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) { /* clipboard unavailable */ }
    document.body.removeChild(ta);
  }

  function wireCopyButtons() {
    var buttons = document.querySelectorAll(".copy-btn");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () {
        var btn = this;
        var wrap = btn.parentElement;
        var pre = wrap ? wrap.querySelector(".copy-block") : null;
        if (!pre) return;
        var text = pre.textContent;
        var lang = root.getAttribute("data-active-lang") || "en";
        var done = function () {
          var orig = btn.innerHTML;
          btn.textContent = COPIED[lang] || COPIED.en;
          btn.classList.add("copied");
          setTimeout(function () {
            btn.innerHTML = orig;
            btn.classList.remove("copied");
          }, 1500);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, function () {
            fallbackCopy(text);
            done();
          });
        } else {
          fallbackCopy(text);
          done();
        }
      });
    }
  }

  /* Journey pills: filter the "See the process in action" moment cards
     inside the active language block; "See all" returns to All. */
  function wireJourneyPills() {
    var groups = document.querySelectorAll(".journey-pills");
    for (var i = 0; i < groups.length; i++) {
      (function (group) {
        var block = group.closest(".lang-block");
        if (!block) return;
        var pills = group.querySelectorAll(".pill");
        var cards = block.querySelectorAll(".moment-card");
        var seeAll = group.querySelector(".see-all");
        function apply(filter) {
          for (var p = 0; p < pills.length; p++) {
            pills[p].classList.toggle("active", pills[p].getAttribute("data-pill") === filter);
          }
          for (var c = 0; c < cards.length; c++) {
            var show = filter === "all" || cards[c].getAttribute("data-group") === filter;
            cards[c].style.display = show ? "" : "none";
          }
          if (seeAll) seeAll.hidden = (filter === "all");
        }
        for (var k = 0; k < pills.length; k++) {
          pills[k].addEventListener("click", function () {
            apply(this.getAttribute("data-pill"));
          });
        }
        apply("all");
      })(groups[i]);
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    var buttons = document.querySelectorAll(".lang-switcher button");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () {
        setLang(this.getAttribute("data-set-lang"));
      });
    }
    // Honour a ?lang=xx query when the page is opened with one.
    var match = window.location.search.match(/[?&]lang=(en|es|fr|pt|it)\b/);
    if (match) setLang(match[1]);

    // Demo builder: live-update the sample block as the visitor types.
    var fields = document.querySelectorAll("[data-demo-field]");
    for (var i = 0; i < fields.length; i++) {
      fields[i].addEventListener("input", applyDemo);
    }
    applyDemo();
    wireCopyButtons();
    wireJourneyPills();
  });
})();

/* GO-LIVE CONFIG — fills the site from window.GO_LIVE_CONFIG (one place,
   in index.html). Recurring sale windows come from saleWindows. Outside a
   window the site shows $35 only and, once a window has ended, the
   "sale-window price is off the table" note. (Launch-window wording was
   retired 14 Dec 2026; goLiveDate stays empty and no launch copy exists.) */
(function () {
  var LOCALES = {en: "en-GB", es: "es-ES", fr: "fr-FR", pt: "pt-PT", it: "it-IT"};
  function parseD(s) {
    if (!s) return null;
    var p = String(s).split("-");
    if (p.length !== 3) return null;
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    return isNaN(d.getTime()) ? null : d;
  }
  function addDays(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
  function dayOnly(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function fmt(d, lang) {
    try { return d.toLocaleDateString(LOCALES[lang] || "en-GB", {day: "numeric", month: "long", year: "numeric"}); }
    catch (e) { return d.toDateString(); }
  }
  function langOf(el) {
    var b = el.closest ? el.closest("[data-lang]") : null;
    return b ? b.getAttribute("data-lang") : "en";
  }
  function applyGoLive() {
    var cfg = window.GO_LIVE_CONFIG || {};
    var goLive = parseD(cfg.goLiveDate || "");
    var launch = goLive ? {start: goLive, end: addDays(goLive, 14), price: 25} : null;
    var wins = [];
    if (launch) wins.push(launch);
    (Array.isArray(cfg.saleWindows) ? cfg.saleWindows : []).forEach(function (w) {
      var s = parseD(w.start || ""), e = parseD(w.end || "");
      if (s && e) wins.push({start: s, end: e, price: w.price || 25});
    });
    var today = dayOnly(new Date()), active = null, ended = false;
    wins.forEach(function (w) {
      if (dayOnly(w.start) <= today && today <= dayOnly(w.end)) active = w;
      if (dayOnly(w.end) < today) ended = true;
    });
    var current = active || launch;
    if (current) {
      document.querySelectorAll("[data-launch-start]").forEach(function (el) { el.textContent = fmt(current.start, langOf(el)); });
      document.querySelectorAll("[data-launch-end]").forEach(function (el) { el.textContent = fmt(current.end, langOf(el)); });
    }
    var prices = document.querySelectorAll(".price");
    var offers = document.querySelectorAll(".launch-offer");
    var closed = document.querySelectorAll("[data-sale-closed]");
    if (active) {
      prices.forEach(function (el) { el.textContent = "$" + active.price; });
      offers.forEach(function (el) { el.hidden = false; });
      closed.forEach(function (el) { el.hidden = true; });
    } else if (ended) {
      prices.forEach(function (el) { el.textContent = "$35"; });
      offers.forEach(function (el) { el.hidden = true; });
      closed.forEach(function (el) { el.hidden = false; });
    }
    /* Premium Bundle price: $45 in a sale window, $55 regular — set after
       the base .price pass above, which also matches the bundle element. */
    var bundlePrices = document.querySelectorAll("[data-bundle-price]");
    var bundleClosed = document.querySelectorAll("[data-bundle-closed]");
    if (active) {
      bundlePrices.forEach(function (el) { el.textContent = "$45"; });
      bundleClosed.forEach(function (el) { el.hidden = true; });
    } else if (ended) {
      bundlePrices.forEach(function (el) { el.textContent = "$55"; });
      bundleClosed.forEach(function (el) { el.hidden = false; });
    }
    /* Standard Bundle price (Coming Soon display): $29 in a sale window,
       $39 regular — set after the base .price pass above, which also
       matches this element. */
    var standardPrices = document.querySelectorAll("[data-standard-price]");
    var standardClosed = document.querySelectorAll("[data-standard-closed]");
    if (active) {
      standardPrices.forEach(function (el) { el.textContent = "$29"; });
      standardClosed.forEach(function (el) { el.hidden = true; });
    } else if (ended) {
      standardPrices.forEach(function (el) { el.textContent = "$39"; });
      standardClosed.forEach(function (el) { el.hidden = false; });
    }
    /* Countdown timer: counts down to the end of the active $25 sale
       window (date-driven from this config). The timer goes up at window
       start and comes off at close; outside a window the bar stays hidden.
       (The static launch-price lines were retired 14 Dec 2026 — there is
       no launch window; goLiveDate stays empty.) */
    var bar = document.getElementById("timer-bar");
    var live = document.querySelector("[data-timer-live]");
    function showTimer(which) {
      if (!bar) return;
      bar.hidden = !which;
      if (live) live.hidden = which !== "live";
    }
    function pad(n) { return (n < 10 ? "0" : "") + n; }
    function tick() {
      if (!active || !bar || bar.hidden) return;
      var end = new Date(active.end.getFullYear(), active.end.getMonth(), active.end.getDate(), 23, 59, 59);
      var ms = end.getTime() - Date.now();
      if (ms <= 0) { showTimer(null); return; }
      var s = Math.floor(ms / 1000);
      var d = Math.floor(s / 86400); s -= d * 86400;
      var h = Math.floor(s / 3600); s -= h * 3600;
      var m = Math.floor(s / 60); s -= m * 60;
      var set = function (sel, v) { document.querySelectorAll(sel).forEach(function (el) { el.textContent = v; }); };
      set("[data-countdown-days]", String(d));
      set("[data-countdown-hours]", pad(h));
      set("[data-countdown-mins]", pad(m));
      set("[data-countdown-secs]", pad(s));
    }
    if (active) { showTimer("live"); tick(); setInterval(tick, 1000); }
    else { showTimer(null); }
    if (cfg.liveDomain) {
      var dom = String(cfg.liveDomain).replace(/^https?:\/\//, "").replace(/\/$/, "");
      document.querySelectorAll("[data-go-live-domain]").forEach(function (el) {
        var url = "https://" + dom + (el.getAttribute("data-domain-path") || "/");
        if (el.tagName === "LINK" || el.tagName === "A") el.setAttribute("href", url);
        else el.setAttribute("content", url);
      });
      var ld = document.querySelector('script[type="application/ld+json"]');
      if (ld && ld.textContent.indexOf('"url":""') >= 0)
        ld.textContent = ld.textContent.replace('"url":""', '"url":"https://' + dom + '/"');
    }
    var buyBtns = document.querySelectorAll('[data-go-live="payment-link"]');
    var buyLink = active ? (cfg.launchPaymentLink || cfg.paymentLink) : cfg.paymentLink;
    if (buyLink) {
      buyBtns.forEach(function (a) { a.setAttribute("href", buyLink); a.removeAttribute("aria-disabled"); });
    } else {
      buyBtns.forEach(function (a) {
        a.setAttribute("aria-disabled", "true");
        a.addEventListener("click", function (ev) { ev.preventDefault(); });
      });
    }
    var bundleBtns = document.querySelectorAll('[data-go-live="bundle-link"]');
    var bundleLinks = cfg.bundleLinks || {};
    var bundleLink = active ? (bundleLinks.launch || bundleLinks.regular) : bundleLinks.regular;
    if (bundleLink) {
      bundleBtns.forEach(function (a) { a.setAttribute("href", bundleLink); a.removeAttribute("aria-disabled"); });
    } else {
      bundleBtns.forEach(function (a) {
        a.setAttribute("aria-disabled", "true");
        a.addEventListener("click", function (ev) { ev.preventDefault(); });
      });
    }
    var form = document.querySelector('form[data-go-live="contact-email"]');
    if (form) {
      // House mailer (Form Delivery Standard, 21 Dec 2026): in-page submit to
      // the OAE form Worker (Cloudflare Email Service -> cfg.contactEmail's
      // mailbox); the in-page thank-you shows only on a confirmed ok:true.
      // FormSubmit removed (defect #270).
      var ERR = { en: "Something went wrong \u2014 please try again.", es: "Algo sali\u00f3 mal \u2014 int\u00e9ntalo de nuevo.", fr: "Un probl\u00e8me est survenu \u2014 veuillez r\u00e9essayer.", pt: "Algo correu mal \u2014 tente novamente.", it: "Qualcosa \u00e8 andato storto \u2014 riprova." };
      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var btn = form.querySelector('button[type="submit"]');
        var status = document.getElementById("oae-status");
        if (btn) btn.disabled = true;
        if (status) { status.hidden = true; status.textContent = ""; }
        var payload = {
          name: (form.querySelector('[name="name"]') || {}).value || "",
          email: (form.querySelector('[name="email"]') || {}).value || "",
          message: (form.querySelector('[name="message"]') || {}).value || ""
        };
        fetch("https://oae-form-mailer.one-agent-enterprise.workers.dev/", { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify(payload) })
          .then(function (r) { return r.json(); })
          .then(function (j) {
            if (!j || j.ok !== true) throw new Error("not confirmed");
            form.hidden = true;
            var thanks = document.getElementById("oae-thanks");
            if (thanks) thanks.hidden = false;
          })
          .catch(function () {
            if (btn) btn.disabled = false;
            if (status) {
              var lang = document.documentElement.getAttribute("data-active-lang") || "en";
              status.textContent = ERR[lang] || ERR.en;
              status.hidden = false;
            }
          });
      });
    }
    var notifyForm = document.querySelector("form.notify-form");
    if (notifyForm) {
      // Audiobook notify-me (24 Dec 2026): same house mailer as the contact
      // form; the AUDIOBOOK NOTIFY-ME marker in the message is what routes
      // the signup into the Contact List's audiobook category.
      var NERR = { en: "Something went wrong \u2014 please try again.", es: "Algo sali\u00f3 mal \u2014 int\u00e9ntalo de nuevo.", fr: "Un probl\u00e8me est survenu \u2014 veuillez r\u00e9essayer.", pt: "Algo correu mal \u2014 tente novamente.", it: "Qualcosa \u00e8 andato storto \u2014 riprova." };
      notifyForm.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var btn = notifyForm.querySelector('button[type="submit"]');
        var status = document.getElementById("notify-status");
        if (btn) btn.disabled = true;
        if (status) { status.hidden = true; status.textContent = ""; }
        var lang = document.documentElement.getAttribute("data-active-lang") || "en";
        var payload = {
          name: "Audiobook notify-me",
          email: (notifyForm.querySelector('[name="email"]') || {}).value || "",
          message: "AUDIOBOOK NOTIFY-ME \u2014 oneagententerprise.com Coming Soon section (language: " + lang + "). Add this email to the One Agent Enterprise Contact List under the audiobook category."
        };
        fetch("https://oae-form-mailer.one-agent-enterprise.workers.dev/", { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify(payload) })
          .then(function (r) { return r.json(); })
          .then(function (j) {
            if (!j || j.ok !== true) throw new Error("not confirmed");
            notifyForm.hidden = true;
            var thanks = document.getElementById("notify-thanks");
            if (thanks) thanks.hidden = false;
          })
          .catch(function () {
            if (btn) btn.disabled = false;
            if (status) {
              status.textContent = NERR[lang] || NERR.en;
              status.hidden = false;
            }
          });
      });
    }
    document.querySelectorAll(".form-not-live").forEach(function (el) { el.hidden = !!cfg.contactEmail; });
    [["terms-url", cfg.termsUrl], ["privacy-url", cfg.privacyUrl], ["refund-url", cfg.refundUrl]].forEach(function (pair) {
      document.querySelectorAll('[data-go-live="' + pair[0] + '"]').forEach(function (a) {
        if (pair[1]) { a.setAttribute("href", pair[1]); a.removeAttribute("aria-disabled"); }
        else {
          a.setAttribute("aria-disabled", "true");
          a.addEventListener("click", function (ev) { ev.preventDefault(); });
        }
      });
    });
  }
  document.addEventListener("DOMContentLoaded", applyGoLive);
})();
