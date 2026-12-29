(function () {
  "use strict";

  const CFG = window.ELITE_CONFIG || {};
  const KEYS = {
    URL: "egs_apps_script_url",
    LANG: "egs_lang",
    PIN: "egs_admin_pin_ok",
    DEMO_DB: "egs_demo_db_v2",
    SPUN: "egs_spun_phones"
  };

  let currentLang = localStorage.getItem(KEYS.LANG) || "te";
  let selectedPkgIds = new Set();
  let isSpinning = false;
  let wheelAngle = 0;
  let deferredPrompt = null;

  const I18N = {
    te: {
      installTitle: "యాప్ ఇన్‌స్టాల్ చేయండి",
      installSub: "హోమ్ స్క్రీన్‌లో సేవ్ చేసుకోండి",
      installBtn: "ఇన్‌స్టాల్",
      ladiesOnly: "👑 మహిళలకు మాత్రమే • 3-in-1 రాయల్ స్టూడియో • గుంటూరు",
      heroTitle: "Elite Glam Studio & Designer Boutique",
      heroAddress: "శ్యామల నగర్, అబ్దుల్ కలాం షాదీఖానా దగ్గర, గుంటూరు",
      bookNow: "WhatsApp బుకింగ్",
      myCard: "నా VIP కార్డ్",
      galleryTitle: "✨ మా రియల్ వర్క్ & 3 విభాగాలు",
      pkgTitle: "💍 స్మార్ట్ బ్రైడల్ & ఫెస్టివల్ ప్యాకేజీ క్యాలిక్యులేటర్",
      pkgSub: "3 విభాగాల (పార్లర్ + టైలరింగ్ + జ్యువెలరీ) నుండి ఎంచుకుంటే ఆటోమేటిక్‌గా 10% కాంబో డిస్కౌంట్ లభిస్తుంది!",
      estTotal: "అంచనా మొత్తం:",
      pkgWaBtn: "ఈ ప్యాకేజీ WhatsApp లో బుక్ చేయండి",
      loyaltyTitle: "👑 5-స్టాంప్ రాయల్ లాయల్టీ & వాలెట్",
      loyaltySub: "పార్లర్, టైలరింగ్ లేదా జ్యువెలరీ — ఏ సేవ తీసుకున్నా స్టాంప్స్ & ప్రీపెయిడ్ బ్యాలెన్స్ చెక్ చేసుకోండి.",
      phoneLabel: "మొబైల్ నంబర్ (10 అంకెలు)",
      checkCardBtn: "🔍 నా కార్డ్ చెక్ చేయి",
      prepaidBalance: "ప్రీపెయిడ్ వాలెట్ బ్యాలెన్స్",
      trackTitle: "🧵 లైవ్ టైలరింగ్ ఆర్డర్ ట్రాకర్",
      trackSub: "మీ బ్లౌజ్ లేదా డ్రెస్ స్టిచింగ్ స్టేటస్ తెలుసుకోవడానికి ఆర్డర్ ID లేదా ఫోన్ నంబర్ ఇవ్వండి.",
      trackInputLabel: "Order ID (ఉదా: EGS-101) లేదా మొబైల్ నంబర్",
      trackBtn: "🔎 ఆర్డర్ స్టేటస్ చూడు",
      spinTitle: "🎡 స్పిన్ & విన్ — రాయల్ ఆఫర్ గెలవండి!",
      spinSub: "మీ పేరు & ఫోన్ నంబర్ ఇచ్చి వీల్ తిప్పండి — ఖచ్చితమైన గిఫ్ట్ కూపన్ పొందండి!",
      nameLabel: "మీ పేరు",
      phoneShort: "ఫోన్ నంబర్",
      spinNowBtn: "✨ వీల్ తిప్పండి (SPIN NOW)",
      congrats: "🎉 అభినందనలు! మీరు గెలిచిన ఆఫర్:",
      couponNote: "ఈ కూపన్ కోడ్‌ను స్టూడియోలో చూపించి ఆఫర్ పొందండి.",
      claimWa: "WhatsApp లో కూపన్ సేవ్ చేయండి",
      adminLoginTitle: "🔐 స్టాఫ్ అడ్మిన్ లాగిన్",
      adminPinHint: "స్టాంప్స్, వాలెట్, టైలరింగ్ ఆర్డర్లు & Google Sheets సింక్ కోసం PIN ఇవ్వండి (Default: 2026).",
      unlockBtn: "🔓 అన్‌లాక్ చేయండి",
      navHome: "హోమ్", navLoyalty: "లాయల్టీ", navTrack: "ట్రాకర్", navSpin: "స్పిన్", navAdmin: "స్టాఫ్"
    },
    en: {
      installTitle: "Install Studio App",
      installSub: "Add to your Home Screen for 1-tap access",
      installBtn: "Install",
      ladiesOnly: "👑 Ladies-Only • 3-in-1 Royal Studio • Guntur",
      heroTitle: "Elite Glam Studio & Designer Boutique",
      heroAddress: "Syamala Nagar, near Abdulkalam Shadikhana, Guntur, AP",
      bookNow: "Book on WhatsApp",
      myCard: "My VIP Card",
      galleryTitle: "✨ Our Real Work & 3 Signature Wings",
      pkgTitle: "💍 Smart Bridal & Festival Package Calculator",
      pkgSub: "Pick from all 3 wings (Parlour + Tailoring + Jewellery) to unlock an automatic 10% Royal Combo Discount!",
      estTotal: "Estimated Total:",
      pkgWaBtn: "Book This Package on WhatsApp",
      loyaltyTitle: "👑 5-Stamp Royal Loyalty & Wallet",
      loyaltySub: "Check your combined stamps & prepaid wallet balance across Parlour, Tailoring & Jewellery.",
      phoneLabel: "Mobile Number (10 digits)",
      checkCardBtn: "🔍 Check My Card",
      prepaidBalance: "Prepaid Wallet Balance",
      trackTitle: "🧵 Live Tailoring Order Tracker",
      trackSub: "Enter your Order ID or mobile number to track live blouse/dress stitching status.",
      trackInputLabel: "Order ID (e.g. EGS-101) or Mobile Number",
      trackBtn: "🔎 Track Order Status",
      spinTitle: "🎡 Spin & Win — Unlock a Royal Offer!",
      spinSub: "Enter your name & phone number and spin the wheel for an instant gift coupon!",
      nameLabel: "Your Name",
      phoneShort: "Phone Number",
      spinNowBtn: "✨ SPIN THE WHEEL",
      congrats: "🎉 Congratulations! You Won:",
      couponNote: "Show this coupon code at the studio to redeem your reward.",
      claimWa: "Save Coupon on WhatsApp",
      adminLoginTitle: "🔐 Staff Admin Login",
      adminPinHint: "Enter Staff PIN to update stamps, wallet, tailoring orders & Sheets sync (Default: 2026).",
      unlockBtn: "🔓 Unlock Staff Panel",
      navHome: "Home", navLoyalty: "Loyalty", navTrack: "Tracker", navSpin: "Spin", navAdmin: "Staff"
    }
  };

  function getScriptUrl() {
    return (localStorage.getItem(KEYS.URL) || "").trim() || (CFG.APPS_SCRIPT_URL || "").trim();
  }

  function updateSyncBadge() {
    const el = document.getElementById("syncStatusLabel");
    if (!el) return;
    el.innerHTML = getScriptUrl()
      ? '<span class="sync-dot live"></span>Google Sheets Live'
      : '<span class="sync-dot demo"></span>Demo Mode (v2)';
  }

  function showToast(msg) {
    const t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(window._egsToast);
    window._egsToast = setTimeout(() => t.classList.remove("show"), 3200);
  }

  function cleanPhone(v) { return String(v || "").replace(/\D/g, "").slice(-10); }

  function getDemoDB() {
    try {
      const raw = localStorage.getItem(KEYS.DEMO_DB);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    const seed = {
      customers: {
        "9848012345": { phone: "9848012345", name: "Lakshmi Devi (Demo)", stamps: 3, totalStamps: 8, wallet: 1500, lastWing: "Parlour", lastVisit: "2026-12-28", notes: "" }
      },
      orders: [
        { orderId: "EGS-101", phone: "9848012345", customerName: "Lakshmi Devi (Demo)", garmentType: "Maggam Bridal Blouse", status: "Stitching", totalAmount: 1800, paidAmount: 1000, balanceDue: 800, orderDate: "2026-12-27", deliveryDate: "2027-01-02", notes: "Elbow sleeves, gold tassels" }
      ],
      leads: []
    };
    localStorage.setItem(KEYS.DEMO_DB, JSON.stringify(seed));
    return seed;
  }

  function saveDemoDB(db) { localStorage.setItem(KEYS.DEMO_DB, JSON.stringify(db)); }

  async function apiCall(action, payload) {
    const url = getScriptUrl();
    if (!url) return localDemoHandler(action, payload);
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ action, ...payload })
      });
      return await res.json();
    } catch (err) {
      showToast("Sheet sync error — check Apps Script URL");
      return { ok: false, error: err.message || "Network error" };
    }
  }

  function localDemoHandler(action, payload) {
    const db = getDemoDB();
    const today = new Date().toISOString().slice(0, 10);
    if (action === "ping") return { ok: true, mode: "demo" };
    if (action === "getLoyalty") {
      const c = db.customers[cleanPhone(payload.phone)];
      return c ? { ok: true, customer: c } : { ok: false, notFound: true };
    }
    if (action === "updateLoyalty") {
      if (String(payload.pin) !== String(CFG.DEFAULT_ADMIN_PIN || "2026")) return { ok: false, error: "Invalid PIN" };
      const p = cleanPhone(payload.phone);
      const ex = db.customers[p] || { phone: p, name: payload.name || "Customer", stamps: 0, totalStamps: 0, wallet: 0, lastWing: payload.wing || "Parlour", lastVisit: today, notes: "" };
      const sD = Number(payload.stampsDelta || 0), wD = Number(payload.walletDelta || 0);
      ex.name = payload.name || ex.name;
      ex.stamps = Math.max(0, ex.stamps + sD);
      if (sD > 0) ex.totalStamps += sD;
      ex.wallet = Math.max(0, ex.wallet + wD);
      ex.lastWing = payload.wing || ex.lastWing;
      ex.lastVisit = today;
      ex.notes = payload.note || ex.notes;
      db.customers[p] = ex;
      saveDemoDB(db);
      return { ok: true, customer: ex };
    }
    if (action === "trackOrder") {
      const q = String(payload.query || "").trim().toUpperCase();
      const qp = cleanPhone(q);
      const matches = db.orders.filter((o) => o.orderId.toUpperCase() === q || (qp.length === 10 && cleanPhone(o.phone) === qp));
      return { ok: true, orders: matches };
    }
    if (action === "upsertOrder") {
      if (String(payload.pin) !== String(CFG.DEFAULT_ADMIN_PIN || "2026")) return { ok: false, error: "Invalid PIN" };
      let oid = (payload.orderId || "").trim().toUpperCase() || ("EGS-" + String(101 + db.orders.length));
      const total = Number(payload.totalAmount || 0), paid = Number(payload.paidAmount || 0);
      const rec = {
        orderId: oid, phone: cleanPhone(payload.phone), customerName: payload.customerName || "Customer",
        garmentType: payload.garmentType || "Designer Blouse", status: payload.status || "Received",
        totalAmount: total, paidAmount: paid, balanceDue: Math.max(0, total - paid),
        orderDate: today, deliveryDate: payload.deliveryDate || "", notes: payload.notes || ""
      };
      const idx = db.orders.findIndex((o) => o.orderId.toUpperCase() === oid);
      if (idx >= 0) db.orders[idx] = rec; else db.orders.unshift(rec);
      saveDemoDB(db);
      return { ok: true, order: rec };
    }
    if (action === "saveSpinLead") {
      db.leads.push({ ts: new Date().toISOString(), ...payload });
      saveDemoDB(db);
      return { ok: true };
    }
    return { ok: false, error: "Unknown action" };
  }

  // Render Studio Real Work Gallery
  function renderGallery() {
    const grid = document.getElementById("galleryGrid");
    if (!grid) return;
    const items = CFG.GALLERY_ITEMS || [];
    grid.innerHTML = items.map((g) => `
      <div class="gallery-tile">
        <div class="gallery-media">
          <span class="gallery-tag">${g.tag}</span>
          <img src="${g.img}" alt="${g.titleEn}" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';" />
          <span style="display:none;">${g.fallbackIcon}</span>
        </div>
        <div class="gallery-cap">${currentLang === "te" ? g.titleTe : g.titleEn}</div>
      </div>
    `).join("");
  }

  // Render Smart Bridal & Festival Package Calculator
  function renderPackageCalc() {
    const list = document.getElementById("pkgList");
    if (!list) return;
    const items = CFG.PACKAGE_ITEMS || [];
    list.innerHTML = items.map((it) => {
      const sel = selectedPkgIds.has(it.id);
      return `<div class="pkg-item ${sel ? "selected" : ""}" data-pkg="${it.id}">
        <div class="pkg-left">
          <div class="pkg-check">${sel ? "✓" : ""}</div>
          <div>
            <div style="font-size:13px;font-weight:700;">${currentLang === "te" ? it.te : it.en}</div>
            <div style="font-size:10.5px;color:#C5A3FF;">${it.wing}</div>
          </div>
        </div>
        <div class="pkg-price">₹${it.price.toLocaleString("en-IN")}</div>
      </div>`;
    }).join("");

    list.querySelectorAll(".pkg-item").forEach((el) => {
      el.addEventListener("click", () => {
        const id = el.getAttribute("data-pkg");
        if (selectedPkgIds.has(id)) selectedPkgIds.delete(id);
        else selectedPkgIds.add(id);
        renderPackageCalc();
      });
    });

    const chosen = items.filter((it) => selectedPkgIds.has(it.id));
    const wingsSet = new Set(chosen.map((c) => c.wing));
    const rawTotal = chosen.reduce((acc, c) => acc + c.price, 0);
    const has3WingCombo = wingsSet.size >= 3;
    const discPct = has3WingCombo ? (CFG.COMBO_DISCOUNT_3WINGS_PCT || 10) : 0;
    const discAmt = Math.round((rawTotal * discPct) / 100);
    const finalAmt = rawTotal - discAmt;

    document.getElementById("pkgFinalAmt").textContent = "₹" + finalAmt.toLocaleString("en-IN");
    const noteEl = document.getElementById("pkgDiscountNote");
    if (has3WingCombo) {
      noteEl.textContent = currentLang === "te"
        ? `🎉 3-Wings రాయల్ కాంబో (${discPct}% ఆఫ్) అప్లై అయింది! మీరు ₹${discAmt.toLocaleString("en-IN")} సేవ్ చేస్తున్నారు!`
        : `🎉 3-Wings Royal Combo (${discPct}% OFF) applied! You save ₹${discAmt.toLocaleString("en-IN")}!`;
    } else {
      noteEl.textContent = currentLang === "te"
        ? "టిప్: పార్లర్ + టైలరింగ్ + జ్యువెలరీ మూడింటి నుండి ఎంచుకుంటే 10% కాంబో డిస్కౌంట్!"
        : "Tip: Select at least 1 item from all 3 wings to unlock 10% Combo Discount!";
    }

    const summaryLines = chosen.length
      ? chosen.map((c) => `- ${c.en} (₹${c.price})`).join("\n")
      : "- General Bridal / Festival Inquiry";
    const msg = `Hi Elite Glam Studio! I built a custom package in your app:\n${summaryLines}\nEstimated Total: ₹${finalAmt}${has3WingCombo ? " (10% 3-Wing Combo Applied)" : ""}`;
    document.getElementById("pkgWaBtn").href = `https://wa.me/${CFG.WHATSAPP_PRIMARY || "916302682115"}?text=${encodeURIComponent(msg)}`;
  }

  function applyLanguage() {
    const dict = I18N[currentLang] || I18N.te;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });
    const btn = document.getElementById("langToggleBtn");
    if (btn) btn.textContent = currentLang === "te" ? "English" : "తెలుగు";
    renderGallery();
    renderPackageCalc();
    drawWheel();
  }

  window.switchTab = function (tabId) {
    document.querySelectorAll(".tab-section").forEach((s) => s.classList.remove("active"));
    document.querySelectorAll(".nav-item").forEach((b) => b.classList.remove("active"));
    const target = document.getElementById("tab-" + tabId);
    if (target) target.classList.add("active");
    const navBtn = document.querySelector('.nav-item[data-tab="' + tabId + '"]');
    if (navBtn) navBtn.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  async function handleLoyaltyLookup() {
    const phone = cleanPhone(document.getElementById("loyaltyPhone").value);
    if (phone.length !== 10) return showToast(currentLang === "te" ? "10 అంకెల మొబైల్ నంబర్ ఇవ్వండి" : "Enter valid 10-digit number");
    const res = await apiCall("getLoyalty", { phone });
    const box = document.getElementById("loyaltyResult");
    if (!res.ok || !res.customer) {
      box.classList.add("hidden");
      return showToast(currentLang === "te" ? "కార్డ్ కనబడలేదు (Demo: 9848012345)" : "No card found (Demo: 9848012345)");
    }
    const c = res.customer, target = CFG.LOYALTY_TARGET || 5;
    document.getElementById("lcName").textContent = c.name || "Royal Member";
    document.getElementById("lcPhone").textContent = "+91 " + c.phone;
    document.getElementById("lcLastWing").textContent = c.lastWing || "All 3 Wings";
    document.getElementById("lcWallet").textContent = "₹" + Number(c.wallet || 0).toLocaleString("en-IN");
    document.getElementById("lcLastVisit").textContent = c.lastVisit ? ("Last Visit: " + c.lastVisit) : "";
    const grid = document.getElementById("stampsGrid");
    grid.innerHTML = "";
    const stamps = Math.min(target, Number(c.stamps || 0));
    for (let i = 1; i <= target; i++) {
      const div = document.createElement("div");
      div.className = "stamp-slot" + (i <= stamps ? " filled" : "");
      div.innerHTML = i <= stamps ? "👑<br>" + i : i;
      grid.appendChild(div);
    }
    document.getElementById("lcRewardMsg").textContent = stamps >= target
      ? (currentLang === "te" ? "🎁 5/5 స్టాంప్స్ పూర్తి! మీ రాయల్ రివార్డ్ సిద్ధంగా ఉంది!" : "🎁 5/5 Stamps Complete! Royal Reward Unlocked!")
      : (currentLang === "te" ? `ఇంకా ${target - stamps} స్టాంప్స్ అయితే రాయల్ రివార్డ్ అన్‌లాక్ అవుతుంది!` : `${target - stamps} more stamp(s) to unlock Royal Reward!`);
    box.classList.remove("hidden");
  }

  const ORDER_STAGES = [
    { key: "Received", te: "ఆర్డర్ తీసుకున్నాము (Received)", en: "Order Received" },
    { key: "Cutting", te: "కటింగ్ పూర్తయింది (Cutting)", en: "Fabric Cutting" },
    { key: "Stitching", te: "స్టిచింగ్ జరుగుతోంది (Stitching)", en: "Stitching in Progress" },
    { key: "Finishing", te: "ఫినిషింగ్ & ఐరనింగ్ (Finishing)", en: "Finishing & Ironing" },
    { key: "Ready", te: "పికప్‌కు సిద్ధంగా ఉంది! (Ready)", en: "Ready for Pickup!" },
    { key: "Delivered", te: "డెలివరీ పూర్తయింది (Delivered)", en: "Delivered" }
  ];

  async function handleOrderLookup() {
    const query = document.getElementById("trackQuery").value.trim();
    if (!query) return showToast("Enter Order ID or phone");
    const res = await apiCall("trackOrder", { query });
    const wrap = document.getElementById("orderResults");
    wrap.innerHTML = "";
    const orders = (res && res.orders) || [];
    if (!orders.length) {
      wrap.innerHTML = `<div class="order-card" style="text-align:center;color:#B6ACC7;">${currentLang === "te" ? "ఆర్డర్ కనబడలేదు (Demo: EGS-101)" : "No order found (Demo: EGS-101)"}</div>`;
      return;
    }
    orders.forEach((o) => {
      const idx = Math.max(0, ORDER_STAGES.findIndex((s) => s.key.toLowerCase() === String(o.status || "").toLowerCase()));
      const stepsHtml = ORDER_STAGES.slice(0, 5).map((st, i) => {
        const cls = i < idx ? "done" : (i === idx || (idx === 5 && i === 4) ? "current" : "");
        return `<div class="step-item ${cls}"><div class="step-dot">${i < idx || idx === 5 ? "✓" : i + 1}</div><div style="font-size:13px;font-weight:600;">${currentLang === "te" ? st.te : st.en}</div></div>`;
      }).join("");
      const waUrl = `https://wa.me/${CFG.WHATSAPP_PRIMARY || "916302682115"}?text=${encodeURIComponent(`Hi Elite Designer Boutique, checking status for Order ${o.orderId} (${o.garmentType}).`)}`;
      const card = document.createElement("div");
      card.className = "order-card";
      card.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <strong style="color:#F3D36B;font-size:15px;">${o.orderId} • ${o.garmentType}</strong>
          <span class="mini-badge">${o.status}</span>
        </div>
        <div style="font-size:12px;color:#B6ACC7;margin-bottom:8px;">👤 ${o.customerName || ""} | 📅 Delivery: <strong style="color:#FFF;">${o.deliveryDate || "-"}</strong></div>
        <div class="stepper">${stepsHtml}</div>
        <div style="display:flex;justify-content:space-between;font-size:12.5px;padding:8px 0;border-top:1px solid rgba(212,175,55,0.2);">
          <span>Total: <strong>₹${o.totalAmount || 0}</strong></span>
          <span>Paid: <strong style="color:#34D399;">₹${o.paidAmount || 0}</strong></span>
          <span>Due: <strong style="color:#F3D36B;">₹${o.balanceDue || 0}</strong></span>
        </div>
        <a class="btn btn-whatsapp" href="${waUrl}" target="_blank" rel="noopener" style="width:100%;margin-top:6px;">💬 ${currentLang === "te" ? "WhatsApp లో అడగండి" : "Ask on WhatsApp"}</a>
      `;
      wrap.appendChild(card);
    });
  }

  function drawWheel() {
    const canvas = document.getElementById("spinCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const prizes = CFG.SPIN_PRIZES || [];
    const n = prizes.length;
    if (!n) return;
    const cx = canvas.width / 2, cy = canvas.height / 2, r = cx - 4, arc = (2 * Math.PI) / n;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    prizes.forEach((p, i) => {
      const start = wheelAngle + i * arc, end = start + arc;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, start, end); ctx.closePath();
      ctx.fillStyle = p.color; ctx.fill(); ctx.strokeStyle = "#F3D36B"; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(start + arc / 2); ctx.textAlign = "right";
      ctx.fillStyle = p.text; ctx.font = "bold 11.5px sans-serif";
      ctx.fillText(currentLang === "te" ? p.labelTe : p.label, r - 14, 4); ctx.restore();
    });
    ctx.beginPath(); ctx.arc(cx, cy, 24, 0, 2 * Math.PI); ctx.fillStyle = "#0B090E"; ctx.fill();
    ctx.strokeStyle = "#F3D36B"; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = "#F3D36B"; ctx.font = "bold 14px sans-serif"; ctx.textAlign = "center"; ctx.fillText("👑", cx, cy + 5);
  }

  function handleSpin() {
    if (isSpinning) return;
    const name = document.getElementById("spinName").value.trim();
    const phone = cleanPhone(document.getElementById("spinPhone").value);
    if (!name || phone.length !== 10) return showToast(currentLang === "te" ? "పేరు మరియు 10 అంకెల ఫోన్ నంబర్ ఇవ్వండి" : "Enter name and 10-digit phone");
    const spun = JSON.parse(localStorage.getItem(KEYS.SPUN) || "[]");
    if (spun.includes(phone)) return showToast(currentLang === "te" ? "ఈ నంబర్‌తో ఇప్పటికే స్పిన్ చేశారు!" : "Already spun with this number!");
    const prizes = CFG.SPIN_PRIZES || [], n = prizes.length, winIdx = Math.floor(Math.random() * n), arc = (2 * Math.PI) / n;
    const finalAngle = (2 * Math.PI * 6) + (1.5 * Math.PI - (winIdx * arc + arc / 2));
    const startAngle = wheelAngle, delta = finalAngle - startAngle, dur = 3600, t0 = performance.now();
    isSpinning = true;
    document.getElementById("spinBtn").disabled = true;
    function step(now) {
      const t = Math.min(1, (now - t0) / dur);
      wheelAngle = startAngle + delta * (1 - Math.pow(1 - t, 3));
      drawWheel();
      if (t < 1) requestAnimationFrame(step);
      else {
        isSpinning = false; wheelAngle %= (2 * Math.PI); document.getElementById("spinBtn").disabled = false;
        const p = prizes[winIdx], coupon = "EGS-" + Math.floor(1000 + Math.random() * 9000);
        document.getElementById("wonPrizeText").textContent = currentLang === "te" ? p.labelTe : p.label;
        document.getElementById("wonCouponCode").textContent = coupon;
        document.getElementById("claimWaBtn").href = `https://wa.me/${CFG.WHATSAPP_PRIMARY || "916302682115"}?text=${encodeURIComponent(`Hi Elite Glam Studio! I won "${p.label}"! Name: ${name}, Phone: ${phone}, Coupon: ${coupon}`)}`;
        document.getElementById("spinPrizeBox").classList.remove("hidden");
        spun.push(phone); localStorage.setItem(KEYS.SPUN, JSON.stringify(spun));
        apiCall("saveSpinLead", { name, phone, prize: p.label, coupon, source: "PWA-QR" });
      }
    }
    requestAnimationFrame(step);
  }

  function getActivePin() { return sessionStorage.getItem(KEYS.PIN) || ""; }

  function unlockAdmin() {
    const pin = document.getElementById("adminPinInput").value.trim();
    if (!pin) return showToast("Enter PIN");
    if (!getScriptUrl() && pin !== String(CFG.DEFAULT_ADMIN_PIN || "2026")) return showToast("Invalid PIN (Default: 2026)");
    sessionStorage.setItem(KEYS.PIN, pin);
    document.getElementById("adminLoginCard").classList.add("hidden");
    document.getElementById("adminPanel").classList.remove("hidden");
    document.getElementById("scriptUrlInput").value = getScriptUrl();
    showToast("Staff Panel Unlocked");
  }

  async function saveScriptUrl() {
    const url = document.getElementById("scriptUrlInput").value.trim();
    if (url && !url.startsWith("https://script.google.com/")) return showToast("Must start with https://script.google.com/");
    localStorage.setItem(KEYS.URL, url);
    updateSyncBadge();
    if (!url) return showToast("Demo Mode Active");
    const res = await apiCall("ping", {});
    showToast(res && res.ok ? "✅ Google Sheets Connected Live!" : "⚠️ Saved URL, check Apps Script deployment.");
  }

  async function handleAdminLoyaltySave() {
    const phone = cleanPhone(document.getElementById("admPhone").value);
    if (phone.length !== 10) return showToast("Enter 10-digit customer phone");
    const res = await apiCall("updateLoyalty", {
      pin: getActivePin(), phone,
      name: document.getElementById("admName").value.trim(),
      wing: document.getElementById("admWing").value,
      stampsDelta: Number(document.getElementById("admStampsDelta").value || 0),
      walletDelta: Number(document.getElementById("admWalletDelta").value || 0),
      note: document.getElementById("admNote").value.trim()
    });
    if (res && res.ok) showToast(`✅ Synced! Stamps: ${res.customer.stamps}/5, Wallet: ₹${res.customer.wallet}`);
    else showToast("❌ " + (res.error || "Sync failed"));
  }

  async function handleAdminOrderSave() {
    const phone = cleanPhone(document.getElementById("ordPhone").value);
    const garmentType = document.getElementById("ordGarment").value.trim();
    if (phone.length !== 10 || !garmentType) return showToast("Phone (10 digits) & Garment required");
    const res = await apiCall("upsertOrder", {
      pin: getActivePin(),
      orderId: document.getElementById("ordId").value.trim(),
      phone,
      customerName: document.getElementById("ordName").value.trim(),
      garmentType,
      status: document.getElementById("ordStatus").value,
      deliveryDate: document.getElementById("ordDelivery").value,
      totalAmount: Number(document.getElementById("ordTotal").value || 0),
      paidAmount: Number(document.getElementById("ordPaid").value || 0),
      notes: document.getElementById("ordNotes").value.trim()
    });
    if (res && res.ok && res.order) {
      const o = res.order;
      document.getElementById("ordId").value = o.orderId;
      showToast(`✅ Order ${o.orderId} saved (${o.status})`);
      // Build 1-tap Telugu WhatsApp Ready/Status Alert to customer!
      const statusLine = o.status === "Ready"
        ? `మీ ${o.garmentType} పికప్‌కు సిద్ధంగా ఉంది! ✨`
        : `మీ ${o.garmentType} ప్రస్తుత స్టేటస్: ${o.status}.`;
      const custMsg = `నమస్కారం ${o.customerName || "మేడమ్"}! 👑\nElite Designer Boutique (శ్యామల నగర్, గుంటూరు) నుండి అప్‌డేట్:\nOrder ID: ${o.orderId}\n${statusLine}\nబ్యాలెన్స్ అమౌంట్: ₹${o.balanceDue || 0}\nధన్యవాదాలు!`;
      document.getElementById("orderWaAlertBtn").href = `https://wa.me/91${o.phone}?text=${encodeURIComponent(custMsg)}`;
      document.getElementById("orderWaAlertBox").classList.remove("hidden");
    } else {
      showToast("❌ " + (res.error || "Order save failed"));
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("waBookPrimary").href = `https://wa.me/${CFG.WHATSAPP_PRIMARY || "916302682115"}?text=${encodeURIComponent("Hi Elite Glam Studio! I would like to book an appointment.")}`;
    document.getElementById("langToggleBtn").addEventListener("click", () => {
      currentLang = currentLang === "te" ? "en" : "te";
      localStorage.setItem(KEYS.LANG, currentLang);
      applyLanguage();
    });
    document.getElementById("checkLoyaltyBtn").addEventListener("click", handleLoyaltyLookup);
    document.getElementById("checkOrderBtn").addEventListener("click", handleOrderLookup);
    document.getElementById("spinBtn").addEventListener("click", handleSpin);
    document.getElementById("adminUnlockBtn").addEventListener("click", unlockAdmin);
    document.getElementById("adminLockBtn").addEventListener("click", () => {
      sessionStorage.removeItem(KEYS.PIN);
      document.getElementById("adminPanel").classList.add("hidden");
      document.getElementById("adminLoginCard").classList.remove("hidden");
    });
    document.getElementById("saveScriptUrlBtn").addEventListener("click", saveScriptUrl);
    document.getElementById("admSaveLoyaltyBtn").addEventListener("click", handleAdminLoyaltySave);
    document.getElementById("admSaveOrderBtn").addEventListener("click", handleAdminOrderSave);

    applyLanguage();
    updateSyncBadge();

    const tab = new URLSearchParams(window.location.search).get("tab");
    if (tab && ["home", "loyalty", "track", "spin", "admin"].includes(tab)) switchTab(tab);

    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredPrompt = e;
      document.getElementById("installBanner").style.display = "flex";
    });
    document.getElementById("installBtn").addEventListener("click", async () => {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      deferredPrompt = null;
      document.getElementById("installBanner").style.display = "none";
    });
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
})();
