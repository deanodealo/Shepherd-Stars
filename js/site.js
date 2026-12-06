/* Shared header, footer and the data-driven sections. */
(function () {
  const S = window.SITE;
  const page = document.body.dataset.page || "";

  const NAV = [
    ["index.html", "Home", "home"],
    ["story.html", "Our Story", "story"],
    ["football.html", "Shepherd Stars FC", "football"],
    ["children.html", "Children & School", "children"],
    ["clinic.html", "Clinic Appeal", "clinic"],
    ["volunteer.html", "Volunteer", "volunteer"]
  ];

  // ---------- helpers ----------
  const gbpValue = (ghs) => ghs / S.rate;
  function gbp(ghs) {
    let v = gbpValue(ghs);
    if (v < 100) v = Math.round(v);
    else if (v < 1000) v = Math.round(v / 5) * 5;
    else v = Math.round(v / 10) * 10;
    return "£" + v.toLocaleString("en-GB");
  }
  const ghs = (n) => "GH₵" + n.toLocaleString("en-GB");
  const allItems = () => [...S.wishlist.team, ...S.wishlist.children, ...S.clinic];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const waLink = (text) => `https://wa.me/${S.contact.whatsapp}?text=${encodeURIComponent(text)}`;
  window.SS = { gbp, ghs };

  // ---------- header ----------
  const header = document.getElementById("site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML = `
      <div class="wrap nav">
        <a class="brand" href="index.html" aria-label="Shepherd Stars FC home">
          <img src="assets/logos/shepherd-stars-crest.svg" alt="" width="46" height="46">
          <span><strong>Shepherd Stars FC</strong><span>& Good Shepherd Child Care, Ghana</span></span>
        </a>
        <button class="menu-toggle" aria-expanded="false" aria-controls="menu" aria-label="Open menu"><span></span><span></span><span></span></button>
        <ul class="menu" id="menu">
          ${NAV.map(([href, label, key]) => `<li><a href="${href}"${key === page ? ' aria-current="page"' : ""}>${label}</a></li>`).join("")}
          <li><a class="btn btn-gold btn-sm" href="give.html">Donate</a></li>
        </ul>
      </div>`;
    const btn = header.querySelector(".menu-toggle");
    const menu = header.querySelector(".menu");
    btn.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    });
  }

  // ---------- footer ----------
  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.className = "site-footer";
    footer.innerHTML = `
      <div class="wrap">
        <div class="foot-grid">
          <div>
            <div class="foot-brand">
              <img src="assets/logos/shepherd-stars-crest.svg" alt="Shepherd Stars FC crest">
              <img src="assets/logos/oak-tree-academy-crest.svg" alt="Oak Tree Academy crest" style="width:48px">
            </div>
            <p>Shepherd Stars FC, Good Shepherd Child Care and Oak Tree Academy, Odupong Ofaakor, Central Region, Ghana.</p>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>${NAV.map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join("")}</ul>
          </div>
          <div>
            <h4>Give</h4>
            <ul>
              <li><a href="give.html">Ways to give</a></li>
              <li><a href="football.html#wishlist">Team wishlist</a></li>
              <li><a href="children.html#wishlist">Children's wishlist</a></li>
              <li><a href="clinic.html">Clinic appeal</a></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li><a href="tel:${S.contact.phone.replace(/\s/g, "")}">${S.contact.phone}</a></li>
              <li><a href="${waLink("Hello, I found you through the Shepherd Stars website.")}" target="_blank" rel="noopener">WhatsApp us</a></li>
              <li><a href="mailto:${S.contact.email}">${S.contact.email}</a></li>
              <li>${S.contact.address}</li>
            </ul>
          </div>
        </div>
        <div class="foot-legal">
          <span>Good Shepherd Child Care is a company limited by guarantee in Ghana (${S.registration.company}) and a licensed non-profit organisation with the Department of Social Welfare (Licence ${S.registration.dswLicence}).</span>
          <a href="https://deanodealo.github.io/dealo/" class="footer-credit" target="_blank" rel="noopener">Site by <img src="assets/logos/dealo.png" alt="Dealo" loading="lazy" decoding="async"></a>
        </div>
      </div>`;
  }

  // ---------- trust line ----------
  document.querySelectorAll("[data-trust]").forEach((el) => {
    el.textContent = `Good Shepherd Child Care is a registered company limited by guarantee in Ghana (${S.registration.company}) and a licensed non-profit organisation with the Department of Social Welfare (Licence ${S.registration.dswLicence}).`;
  });

  // ---------- wishlists ----------
  document.querySelectorAll("[data-wishlist]").forEach((el) => {
    const list = S.wishlist[el.dataset.wishlist] || [];
    if (el.dataset.style === "tiles") {
      el.innerHTML = list.map((it) => `
        <a class="tile" href="give.html?for=${it.id}">
          <div class="pic"><img src="${esc(it.img)}" alt="" loading="lazy"><span class="price">${gbp(it.ghs)}</span></div>
          <div class="tile-body"><h3>${esc(it.title)}</h3><p>${esc(it.text)}</p><span class="btn btn-blue btn-sm">Give this</span></div>
        </a>`).join("");
      return;
    }
    el.innerHTML = list.map((it) => `
      <article class="wish reveal">
        <div class="icon" aria-hidden="true">${it.icon}</div>
        <h3>${esc(it.title)}</h3>
        <p>${esc(it.text)}</p>
        <div class="price"><span class="gbp">${gbp(it.ghs)}</span><span class="ghs">${ghs(it.ghs)}</span></div>
        <a class="btn btn-blue btn-sm" href="give.html?for=${it.id}">Give this</a>
      </article>`).join("");
  });

  // ---------- clinic appeal ----------
  const clinicTotal = S.clinic.reduce((a, s) => a + s.ghs, 0);
  const clinicRaised = S.clinic.reduce((a, s) => a + s.raised, 0);
  document.querySelectorAll("[data-clinic-total]").forEach((el) => (el.textContent = gbp(clinicTotal)));
  document.querySelectorAll("[data-clinic-total-ghs]").forEach((el) => (el.textContent = ghs(clinicTotal)));
  document.querySelectorAll("[data-clinic-raised]").forEach((el) => {
    el.textContent = clinicRaised > 0 ? `${gbp(clinicRaised)} raised so far` : "Appeal just launched";
  });
  document.querySelectorAll("[data-clinic]").forEach((el) => {
    const firstOpen = S.clinic.findIndex((s) => s.raised < s.ghs);
    el.innerHTML = S.clinic.map((s, i) => {
      const pct = Math.min(100, Math.round((s.raised / s.ghs) * 100));
      const now = i === firstOpen;
      return `
        <div class="stage${now ? " now" : ""}">
          <div class="num">${i + 1}</div>
          <div class="info">
            <h3>${esc(s.title)}${now ? '<span class="pill">Now</span>' : ""}</h3>
            <p>${esc(s.text)}</p>
            ${s.raised > 0 ? `<div class="bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div><p class="small">${gbp(s.raised)} of ${gbp(s.ghs)} raised</p>` : ""}
            ${el.dataset.clinic === "buttons" ? `<a class="btn btn-line btn-sm mt-1" href="give.html?for=${s.id}">Give to this stage</a>` : ""}
          </div>
          <div class="amt">${gbp(s.ghs)}<small>${ghs(s.ghs)}</small></div>
        </div>`;
    }).join("");
  });

  // ---------- Sofascore fixtures / table ----------
  document.querySelectorAll("a[data-sofascore]").forEach((a) => {
    a.href = S.sofascore.teamUrl; a.target = "_blank"; a.rel = "noopener";
  });
  document.querySelectorAll("[data-sofascore-widget]").forEach((el) => {
    const url = S.sofascore.widgetUrl;
    if (!url) { el.hidden = true; return; }
    el.innerHTML = `<div style="max-width:768px;margin-inline:auto">
      ${S.sofascore.widgetNote ? `<p class="note blue small">${esc(S.sofascore.widgetNote)}</p>` : ""}
      <iframe src="${esc(url)}" title="League standings" loading="lazy" scrolling="no"
        style="width:100%;height:${Number(S.sofascore.widgetHeight) || 760}px;border:0;border-radius:12px;background:#fff"></iframe>
      <p class="small muted mt-1">Standings provided by <a href="${esc(S.sofascore.leagueUrl || S.sofascore.teamUrl)}" target="_blank" rel="noopener">Sofascore</a>.</p></div>`;
  });

  // ---------- price stats in photo panels ----------
  document.querySelectorAll("[data-price-of]").forEach((li) => {
    const it = allItems().find((i) => i.id === li.dataset.priceOf);
    if (!it) return;
    li.innerHTML = `<a href="give.html?for=${it.id}"><b>${gbp(it.ghs)}</b>${esc(li.dataset.label || it.title)}</a>`;
  });

  // ---------- clinic equipment list ----------
  document.querySelectorAll("[data-clinic-equipment]").forEach((el) => {
    el.innerHTML = (S.clinicEquipment || []).map((c, i) => `
      <details${i === 0 ? " open" : ""}>
        <summary><span>${esc(c.title)}</span><small>${c.items.length} items</small></summary>
        <ul>${c.items.map((it) => `<li>${esc(it)}</li>`).join("")}</ul>
      </details>`).join("");
  });

  // ---------- latest result / next match ----------
  document.querySelectorAll("[data-matches]").forEach((el) => {
    const ms = (S.matches || []).slice().sort((a, b) => a.date.localeCompare(b.date));
    const played = ms.filter((m) => m.us !== null && m.us !== undefined);
    const upcoming = ms.filter((m) => m.us === null || m.us === undefined);
    const last = played[played.length - 1];
    const next = upcoming[0];
    const day = (d) => new Date(d + "T12:00:00").toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
    const sides = (m) => m.home ? ["Shepherd Stars", m.opponent] : [m.opponent, "Shepherd Stars"];
    const card = (m, label) => {
      const [h, a] = sides(m);
      let mid = "v", res = "";
      if (m.us !== null && m.us !== undefined) {
        const [hs, as] = m.home ? [m.us, m.them] : [m.them, m.us];
        mid = `${hs} – ${as}`;
        res = m.us > m.them ? "Win" : m.us < m.them ? "Defeat" : "Draw";
      }
      return `<div class="match">
        <p class="match-label">${label}${res ? ` <span class="match-res match-${res.toLowerCase()}">${res}</span>` : ""}</p>
        <div class="match-teams"><span>${esc(h)}</span><b>${mid}</b><span>${esc(a)}</span></div>
        <p class="match-meta">${day(m.date)}, ${esc(m.time)} · ${esc(m.venue)} · Matchday ${m.matchday}</p>
      </div>`;
    };
    el.innerHTML = (last ? card(last, "Latest result") : "") + (next ? card(next, "Next match") : "");
    if (!last && !next) el.hidden = true;
  });

  // ---------- other needs ----------
  document.querySelectorAll("[data-other-needs]").forEach((el) => {
    el.innerHTML = S.otherNeeds.map((n) => `<li>${esc(n)}</li>`).join("");
  });

  // ---------- give page ----------
  const fill = (sel, val) => document.querySelectorAll(sel).forEach((el) => (el.textContent = val));
  fill("[data-bank-bank]", S.bank.bank);
  fill("[data-bank-branch]", S.bank.branch);
  fill("[data-bank-name]", S.bank.accountName);
  fill("[data-bank-number]", S.bank.accountNumber);
  fill("[data-bank-swift]", S.bank.swift || "Ask us — we'll send it to you");
  fill("[data-momo-network]", S.momo.network);
  fill("[data-momo-number]", S.momo.number);
  fill("[data-momo-name]", S.momo.name);
  fill("[data-rate-note]", S.rateNote);
  fill("[data-phone]", S.contact.phone);
  fill("[data-email]", S.contact.email);
  document.querySelectorAll("a[data-mailto]").forEach((a) => (a.href = `mailto:${S.contact.email}`));
  document.querySelectorAll("a[data-tel]").forEach((a) => (a.href = `tel:${S.contact.phone.replace(/\s/g, "")}`));

  const forBox = document.querySelector("[data-giving-for]");
  const params = new URLSearchParams(location.search);
  const forId = params.get("for");
  let item = forId && allItems().find((i) => i.id === forId);
  if (forBox && item) {
    forBox.classList.add("show");
    forBox.querySelector("[data-for-title]").textContent = item.title;
    forBox.querySelector("[data-for-amount]").textContent = `${gbp(item.ghs)} (${ghs(item.ghs)})`;
    document.querySelectorAll("[data-for-ref]").forEach((el) => (el.textContent = item.id));
  }
  const ref = item ? item.id : "GENERAL";
  document.querySelectorAll("[data-ref]").forEach((el) => (el.textContent = ref));
  document.querySelectorAll("a[data-wa-confirm]").forEach((a) => {
    a.href = waLink(`Hello, I have just sent a donation${item ? ` towards "${item.title}"` : ""} (reference ${ref}). Please let me know when it arrives. Thank you!`);
    a.target = "_blank"; a.rel = "noopener";
  });
  document.querySelectorAll("a[data-wa]").forEach((a) => {
    a.href = waLink(a.dataset.wa || "Hello, I found you through the Shepherd Stars website.");
    a.target = "_blank"; a.rel = "noopener";
  });

  // copy buttons
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const target = document.querySelector(btn.dataset.copy);
      if (!target) return;
      try {
        await navigator.clipboard.writeText(target.textContent.trim());
        const old = btn.textContent; btn.textContent = "Copied";
        setTimeout(() => (btn.textContent = old), 1500);
      } catch (e) { /* clipboard not available */ }
    });
  });

  // ---------- reveal on scroll ----------
  const els = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -40px 0px" });
    els.forEach((el) => io.observe(el));
  } else {
    els.forEach((el) => el.classList.add("in"));
  }
})();
