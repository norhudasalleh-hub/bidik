(function () {
  "use strict";
  var C = window.BIDIK || {};
  var body = document.body;
  var base = body.getAttribute("data-base") || "";
  var kod = body.getAttribute("data-kod") || "";
  var app = document.getElementById("app");
  var THEMES = ["Flora dan fauna", "Budaya", "Cara hidup", "Kraf", "Makanan", "Motif etnik"];
  var ROWS = ["peranti", "iso", "pengatup", "bukaan", "tarikh", "lokasi", "suntingan"];
  var LANGS = [["ms", "BM"], ["en", "EN"]];

  // Teks antara muka. Kandungan pelajar (tajuk, catatan, kapsyen) kekal dalam bahasa asal.
  var L = {
    ms: {
      tag: "Pameran foto dalam talian pelajar AK21903 Komunikasi Foto Digital, UMS. Konsep keunikan Sabah.",
      meta: "Pameran dibuka 22 Disember 2026<br>Undian pelawat ditutup 3 Januari 2027",
      ft_h: "Tentang laman ini",
      ft_1: "Foto, kapsyen dan catatan ialah hak cipta jurugambar masing-masing. Jangan salin atau guna semula tanpa kebenaran. Pameran dipaparkan di bawah nama pena. Susunan paparan dirawakkan setiap kali laman dibuka.",
      ft_2: "Laman ini mengira bilangan lawatan tanpa kuki dan tanpa mengumpul data peribadi pelawat.",
      aduan: "Hantar aduan atau permintaan buang foto", aduan2: "(tindakan dalam 24 jam).",
      aduan0: "Untuk aduan atau permintaan buang foto, hubungi pensyarah kursus.",
      banner: "<b>Data contoh.</b> Semua pameran, nama pena dan foto di sini ialah contoh untuk menguji laman. Bukan karya pelajar.",
      about_h: "Tentang BIDIK Cerita Kita",
      about: [
        "BIDIK Cerita Kita ialah pameran foto dalam talian oleh pelajar kursus AK21903 Komunikasi Foto Digital, Program Komunikasi, Fakulti Sains Sosial dan Kemanusiaan, Universiti Malaysia Sabah, Semester 1 Sesi 2026/2027.",
        "Setiap pelajar memilih satu daripada enam tema yang ditetapkan, iaitu flora dan fauna, budaya, cara hidup, kraf, makanan dan motif etnik, lalu menampilkan keunikan Sabah melalui tema itu. Kisahnya disampaikan melalui dua foto kewartawanan. Setiap pelajar turut menghasilkan iklan khidmat masyarakat dan iklan pameran.",
        "Pameran ini memberi pelajar pengalaman sebenar mempamerkan karya kepada khalayak umum, bukan hanya kepada pensyarah. Pelawat boleh menilai pameran melalui undian dari 22 Disember 2026 hingga 3 Januari 2027.",
        "Semua karya dipaparkan di bawah nama pena. Individu dalam foto telah memberi kebenaran kepada jurugambar."],
      hero: "Foto pembuka", eyebrow: "Pameran foto dalam talian", go: "Lihat pameran", lensa: "Sabah dalam lensa", lensa_n: "Foto-foto ini dirakam oleh pensyarah kursus pada 2018, dari Bukit Perahu dan Kundasang hingga Likas. Setiap satunya hanya sudut kecil Sabah, namun bersama-sama ia menunjukkan betapa kaya dan uniknya tempat kita untuk diceritakan. Itulah semangat BIDIK Cerita Kita, iaitu membidik keunikan Sabah dengan lensa sendiri. Klik foto untuk membaca kisah di sebaliknya.", info: "Tentang foto ini", src: "Sumber", close: "Tutup",
      sec: "Pameran pelajar", all: "Semua", filt: "Tapis mengikut tema", shuffle: "Susun semula secara rawak",
      note: " pameran. Susunan paparan dirawakkan setiap kali laman dibuka. Tema digunakan untuk menapis paparan dan tidak dinilai.",
      none: "Tiada pameran dalam tema ini.",
      themes: THEMES,
      back: "Kembali ke semua pameran", by: "Oleh ",
      ad: "Iklan Pameran", psa: "Iklan Khidmat Masyarakat (PSA)", kredit: "Kredit reka bentuk. ",
      stmt: "Catatan Pameran", journo: "Foto Kewartawanan", foto: "Foto ",
      rows: ["Peranti", "ISO", "Kelajuan pengatup", "Bukaan", "Tarikh", "Lokasi", "Suntingan dibuat"],
      v_h: "Undi pameran ini", v_lead: "Undian anda berdasarkan dua foto kewartawanan di atas.",
      v_fine: "Anda dibawa ke borang Google dan perlu log masuk dengan akaun Google. Nilaikan dua perkara dengan 1 hingga 5 bintang, iaitu Daya Tarikan Visual serta Impak dan Keterlibatan. Satu akaun Google, satu undian bagi setiap pameran. Pelajar tidak boleh mengundi pameran sendiri. Markah dikira daripada purata bintang, bukan bilangan undian. E-mel anda hanya digunakan untuk menyemak undian pendua dan dipadam selepas markah dimuktamadkan.",
      v_btn: "Undi pameran ini", v_before: "Undian dibuka pada 22 Disember 2026.",
      v_after: "Undian telah ditutup pada 3 Januari 2027. Terima kasih kepada semua pengundi.",
      v_nourl: "Pautan borang undian belum ditetapkan.",
      v_prev: "Mod pratonton. Butang ini hanya kelihatan dalam tempoh undian apabila laman dibuka kepada umum.",
      share: "Kongsi pameran ini", copied: "Pautan disalin. Tampal di WhatsApp atau media sosial.", copy: "Salin pautan ini",
      notfound: "Pameran ini tidak ditemui.", fail: "Data pameran tidak dapat dimuatkan. Cuba muat semula halaman."
    },
    en: {
      tag: "Online photo exhibition by AK21903 Digital Photo Communication students, UMS. Concept: the uniqueness of Sabah.",
      meta: "Exhibition opens 22 December 2026<br>Visitor voting closes 3 January 2027",
      ft_h: "About this site",
      ft_1: "Photos, captions and statements are the copyright of their photographers. Do not copy or reuse them without permission. Exhibitions are shown under pen names. The display order is shuffled each time the site loads.",
      ft_2: "This site counts visits without cookies and without collecting visitors' personal data.",
      aduan: "Send a complaint or a photo removal request", aduan2: "(action within 24 hours).",
      aduan0: "For complaints or photo removal requests, contact the course lecturer.",
      banner: "<b>Sample data.</b> All exhibitions, pen names and photos here are samples for testing the site. They are not student work.",
      about_h: "About BIDIK Cerita Kita",
      about: [
        "BIDIK Cerita Kita is an online photo exhibition by students of AK21903 Digital Photo Communication, Communication Programme, Faculty of Social Sciences and Humanities, Universiti Malaysia Sabah, Semester 1 of the 2026/2027 session.",
        "Each student chose one of six set themes, namely flora and fauna, culture, way of life, craft, food and ethnic motifs, and used it to show the uniqueness of Sabah. The story is told through two photojournalism photos. Each student also produced a public service announcement and an exhibition advertisement.",
        "The exhibition gives students real experience of presenting their work to the public, not only to their lecturer. Visitors can rate the exhibitions by voting from 22 December 2026 to 3 January 2027.",
        "All works are shown under pen names. People who appear in the photos gave their permission to the photographers."],
      hero: "Opening photo", eyebrow: "Online photo exhibition", go: "See the exhibitions", lensa: "Sabah through the lens", lensa_n: "These photos were taken by the course lecturer in 2018, from Bukit Perahu and Kundasang to Likas. Each is only a small corner of Sabah, yet together they show how rich and unique our place is to tell stories about. That is the spirit of BIDIK Cerita Kita, which is to aim at the uniqueness of Sabah through our own lens. Click a photo to read the story behind it.", info: "About this photo", src: "Sources", close: "Close",
      sec: "Student exhibitions", all: "All", filt: "Filter by theme", shuffle: "Shuffle again",
      note: " exhibitions. The display order is shuffled each time the site loads. Themes are for filtering only and are not assessed.",
      none: "No exhibitions in this theme.",
      themes: ["Flora and fauna", "Culture", "Way of life", "Craft", "Food", "Ethnic motifs"],
      back: "Back to all exhibitions", by: "By ",
      ad: "Exhibition Advertisement", psa: "Public Service Announcement (PSA)", kredit: "Design credits. ",
      stmt: "Exhibition Statement", journo: "Photojournalism", foto: "Photo ",
      rows: ["Device", "ISO", "Shutter speed", "Aperture", "Date", "Location", "Edits made"],
      v_h: "Vote for this exhibition", v_lead: "Your vote is based on the two photojournalism photos above.",
      v_fine: "You will be taken to a Google form and need to sign in with a Google account. Rate two things from 1 to 5 stars, namely Visual Appeal and Impact and Engagement. One Google account, one vote per exhibition. Students may not vote for their own exhibition. Marks use the average star rating, not the number of votes. Your email is used only to check for duplicate votes and is deleted once marks are final.",
      v_btn: "Vote for this exhibition", v_before: "Voting opens on 22 December 2026.",
      v_after: "Voting closed on 3 January 2027. Thank you to everyone who voted.",
      v_nourl: "The voting form link has not been set.",
      v_prev: "Preview mode. This button only shows during the voting period once the site is public.",
      share: "Share this exhibition", copied: "Link copied. Paste it into WhatsApp or social media.", copy: "Copy this link",
      notfound: "This exhibition was not found.", fail: "The exhibition data could not be loaded. Try reloading the page."
    }
  };

  var lang = "ms";
  try { var sv = localStorage.getItem("bidik_lang"); if (L[sv]) lang = sv; } catch (e) {}
  function T(k) { return (L[lang] && L[lang][k] != null) ? L[lang][k] : L.ms[k]; }
  function themeLabel(t) { var i = THEMES.indexOf(t); return i > -1 ? T("themes")[i] : t; }

  var filter = "";
  var list = [];
  var order = [];
  var current = null;
  
  var data = null;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function emph(s) { return esc(s).replace(/\*([^*]+)\*/g, "<em>$1</em>"); }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function img(k, n, thumb) { return base + "img/" + k + "/" + n + (thumb ? "-k" : "") + ".jpg"; }
  function pageUrl(k) { return new URL(base + "pameran/" + k + ".html", location.href).href; }
  function pick(x) { return x && typeof x === "object" ? (x[lang] || x.ms || "") : (x || ""); }

  function counter() {
    if (!C.GOATCOUNTER) return;
    var s = document.createElement("script");
    s.async = true;
    s.setAttribute("data-goatcounter", "https://" + C.GOATCOUNTER + ".goatcounter.com/count");
    s.src = "https://gc.zgo.at/count.js";
    document.head.appendChild(s);
  }

  // ---------- bingkai laman (kepala, kaki, bahasa) ----------

  function chrome() {
    document.documentElement.lang = lang;
    Array.prototype.forEach.call(document.querySelectorAll("[data-t]"), function (el) {
      el.innerHTML = T(el.getAttribute("data-t"));
    });
    var lg = document.getElementById("lang");
    if (lg) lg.innerHTML = LANGS.map(function (x) {
      return '<button type="button" data-lang="' + x[0] + '" aria-pressed="' + (x[0] === lang) + '" lang="' + x[0] + '">' + x[1] + "</button>";
    }).join("");
    var el = document.getElementById("aduan");
    if (el) el.innerHTML = C.ADUAN_URL
      ? '<a href="' + esc(C.ADUAN_URL) + '" target="_blank" rel="noopener">' + T("aduan") + "</a> " + T("aduan2")
      : T("aduan0");
    var b = document.getElementById("banner");
    if (b) b.innerHTML = data && data.contoh ? '<div class="bar">' + T("banner") + "</div>" : "";
  }

  // ---------- halaman utama ----------

  // Senarai foto untuk kotak info: indeks -1 ialah sampul, 0 ke atas ialah jalur.
  function heroList() { return (C.HERO || []).filter(function (x) { return x && x.src && x.papar !== false; }); }
  function infoItem(i) { return i < 0 ? C.SAMPUL : heroList()[i]; }

  function cover() {
    var x = C.SAMPUL;
    if (!x || !x.src) return "";
    var cap = pick(x.kapsyen);
    return '<section class="cover" aria-label="' + esc(T("hero")) + '"><picture>' +
      (x.srcM ? '<source media="(max-width:760px)" srcset="' + esc(base + x.srcM) + '">' : "") +
      '<img src="' + esc(base + x.src) + '" alt="' + esc(cap) + '"' +
      (x.pos ? ' style="object-position:' + esc(x.pos) + '"' : "") + '></picture><div class="cover-in"><div class="cover-txt">' +
      '<p class="eyebrow">' + esc(T("eyebrow")) + "</p>" +
      '<h2 class="cover-h">BIDIK Cerita Kita</h2><p class="cover-tag">' + esc(T("tag")) + "</p>" +
      '<p class="cover-meta">' + T("meta") + "</p>" +
      '<a class="btn primary" href="#pameran">' + esc(T("go")) + "</a></div>" +
      '<div class="cover-cap">' + (x.kredit ? '<span class="credit">' + esc(pick(x.kredit)) + "</span>" : "") +
      (x.info ? '<button type="button" class="info-btn" data-info="-1" data-box="cinfo" aria-expanded="false" aria-controls="cinfo">ⓘ ' + esc(T("info")) + "</button>" : "") +
      '</div></div></section><div class="hero-info" id="cinfo" hidden></div>';
  }

  function strip() {
    var h = heroList();
    if (!h.length) return "";
    return '<section class="lensa" aria-labelledby="ln"><h2 id="ln" class="sec">' + esc(T("lensa")) + '</h2><p class="note">' + esc(T("lensa_n")) + "</p>" +
      '<div class="lensa-row">' + h.map(function (x, i) {
        return '<figure><button type="button" class="lensa-img" data-info="' + i + '" data-box="sinfo" aria-expanded="false" aria-controls="sinfo">' +
          '<img src="' + esc(base + (x.kecil || x.src)) + '" alt="' + esc(pick(x.kapsyen)) + '" loading="lazy"></button>' +
          "<figcaption>" + esc(pick(x.judul)) + "</figcaption></figure>";
      }).join("") + '</div><div class="hero-info" id="sinfo" hidden></div></section>';
  }

  function showInfo(i, boxId) {
    var x = infoItem(i), box = document.getElementById(boxId);
    if (!x || !box) return;
    var src = (x.sumber || []).map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("");
    var big = boxId === "sinfo" ? '<img class="info-img" src="' + esc(base + x.src) + '" alt="' + esc(pick(x.kapsyen)) + '">' +
"" : "";
    big += '<p class="info-cap">' + esc(pick(x.kapsyen)) + (x.kredit ? ' <span class="credit">' + esc(pick(x.kredit)) + "</span>" : "") + "</p>";
    var inf = pick(x.info), paras = Array.isArray(inf) ? inf : [inf];
    var head = x.tajuk ? "<h3>" + esc(pick(x.tajuk)) + "</h3>" : "";
    box.innerHTML = big + head + paras.map(function (p) { return "<p>" + emph(p) + "</p>"; }).join("") +
      (x.butir ? '<p class="fine">' + emph(pick(x.butir)) + "</p>" : "") +
      (x.nota ? '<p class="fine">' + emph(pick(x.nota)) + "</p>" : "") +
      (x.sunting ? '<p class="fine">' + esc(pick(x.sunting)) + "</p>" : "") +
      (src ? '<p class="fine"><b>' + esc(T("src")) + '</b></p><ul class="src">' + src + "</ul>" : "") +
      '<button type="button" class="btn" data-close="' + boxId + '">' + esc(T("close")) + "</button>";
    box.hidden = false;
    Array.prototype.forEach.call(app.querySelectorAll('[data-box="' + boxId + '"]'), function (b) { b.setAttribute("aria-expanded", b.getAttribute("data-info") == i); });
    if (boxId === "sinfo") box.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function hideInfo(boxId) {
    var box = document.getElementById(boxId);
    if (box) { box.hidden = true; box.innerHTML = ""; }
    Array.prototype.forEach.call(app.querySelectorAll('[data-box="' + boxId + '"]'), function (b) { b.setAttribute("aria-expanded", "false"); });
  }

  // Pada halaman utama, kepala laman terapung di atas foto sampul.
  function placeHeader() {
    var hd = document.querySelector("header.site"), bn = document.getElementById("banner");
    if (!hd) return;
    var h = body.classList.contains("is-home") && bn ? bn.offsetHeight : 0;
    hd.style.top = h ? h + "px" : "";
    document.documentElement.style.setProperty("--bn", h + "px");
  }

  function about() {
    return '<section class="about" aria-labelledby="ab"><h2 id="ab">' + esc(T("about_h")) + "</h2>" +
      T("about").map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</section>";
  }

  function bio() {
    var b = C.BIO;
    if (!b || !b.p) return "";
    var ps = b.p[lang] || b.p.ms || [];
    return '<section class="bio" aria-labelledby="bh"><h2 id="bh">' + esc(pick(b.h)) + "</h2>" +
      ps.map(function (p) {
        var h = esc(p);
        if (b.emel) h = h.split(b.emel).join('<a href="mailto:' + esc(b.emel) + '">' + esc(b.emel) + "</a>");
        return "<p>" + h + "</p>";
      }).join("") + "</section>";
  }

  function cardsHtml() {
    var cards = order.filter(function (e) { return !filter || e.kat === filter; }).map(function (e) {
      return '<a class="card" href="' + base + "pameran/" + esc(e.kod) + '.html"><img src="' + img(e.kod, 1, true) +
        '" alt="' + esc(e.foto[0].kapsyen) + '" loading="lazy"><span class="body"><span class="kod">' + esc(e.kod) + " | " + esc(themeLabel(e.kat)) +
        "</span><h3>" + esc(e.tajuk) + "</h3><p>" + esc(e.pena) + "</p></span></a>";
    }).join("");
    return cards || "<p>" + esc(T("none")) + "</p>";
  }

  function chipsHtml() {
    return [""].concat(THEMES).map(function (c) {
      return '<button class="chip" type="button" data-cat="' + esc(c) + '" aria-pressed="' + (c === filter) + '">' +
        esc(c ? themeLabel(c) : T("all")) + "</button>";
    }).join("");
  }

  function home() {
    var hasCover = !!(C.SAMPUL && C.SAMPUL.src);
    body.classList.toggle("is-home", hasCover);
    app.innerHTML = cover() + about() + strip() + bio() +
      '<h2 class="sec" id="pameran">' + esc(T("sec")) + "</h2>" +
      '<div class="tools"><div class="chips" role="group" aria-label="' + esc(T("filt")) + '">' + chipsHtml() +
      '</div><span class="spacer"></span><button type="button" id="reshuffle">' + esc(T("shuffle")) + "</button></div>" +
      '<p class="note">' + list.length + esc(T("note")) + "</p>" +
      '<div class="grid" id="grid">' + cardsHtml() + "</div>";
    placeHeader();
  }

  function refreshGrid() {
    var g = document.getElementById("grid");
    var ch = app.querySelector(".chips");
    if (g) g.innerHTML = cardsHtml();
    if (ch) ch.innerHTML = chipsHtml();
  }

  // ---------- halaman pameran ----------

  function voteBox(e) {
    var now = Date.now();
    var buka = Date.parse(C.BUKA), tutup = Date.parse(C.TUTUP);
    var st, btn = "";
    var url = "";
    if (C.VOTE_URL) {
      url = C.VOTE_URL + (C.VOTE_URL.indexOf("?") > -1 ? "&" : "?") + (C.VOTE_ENTRY ? encodeURIComponent(C.VOTE_ENTRY) + "=" + encodeURIComponent(e.kod) : "");
    }
    if (!C.PRATONTON && now < buka) st = T("v_before");
    else if (!C.PRATONTON && now >= tutup) st = T("v_after");
    else if (!url) st = T("v_nourl");
    else {
      btn = '<p><a class="btn primary" href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(T("v_btn")) + "</a></p>";
      st = C.PRATONTON ? T("v_prev") : "";
    }
    return '<section class="vote" aria-labelledby="vt"><h3 id="vt">' + esc(T("v_h")) + "</h3>" +
      '<p class="lead"><b>' + esc(T("v_lead")) + "</b></p>" +
      '<p class="fine">' + esc(T("v_fine")) + "</p>" + btn +
      (st ? '<p class="status">' + esc(st) + "</p>" : "") + "</section>";
  }

  function shareBox(e) {
    return '<section class="share"><button type="button" class="btn" id="share" data-url="' + esc(pageUrl(e.kod)) + '" data-title="' +
      esc(e.tajuk + " | BIDIK Cerita Kita") + '">' + esc(T("share")) + '</button><span class="share-st" aria-live="polite"></span></section>';
  }

  function poster(e, n, label) {
    if ((e.tiada || []).indexOf(n) > -1) return "";
    var f = e.foto[n - 1];
    return '<figure class="poster"><span class="genre">' + esc(label) + '</span><a href="' + img(e.kod, n, false) + '" target="_blank" rel="noopener">' +
      '<img src="' + img(e.kod, n, false) + '" alt="' + esc(f.kapsyen) + '"></a></figure>';
  }

  function journo(e, i) {
    var f = e.foto[i];
    var lab = T("rows");
    var rows = ROWS.map(function (k, j) {
      return f[k] ? "<tr><th>" + esc(lab[j]) + "</th><td>" + esc(f[k]) + "</td></tr>" : "";
    }).join("");
    return '<article class="photo"><div class="frame"><img src="' + img(e.kod, i + 1, false) + '" alt="' + esc(f.kapsyen) +
      '"' + (i ? ' loading="lazy"' : "") + '></div><div><span class="genre">' + esc(T("foto")) + (i + 1) +
      '</span><p class="cap">' + esc(f.kapsyen) + '</p><table class="tech"><tbody>' + rows + "</tbody></table></div></article>";
  }

  function detail(e) {
    document.title = e.tajuk + " | " + e.pena + " | BIDIK Cerita Kita";
    app.innerHTML = '<div class="back"><a class="btn" href="' + (base || "./") + '">' + esc(T("back")) + "</a></div>" +
      '<section class="ex-head"><div class="kod">' + esc(e.kod) + " | " + esc(themeLabel(e.kat)) + "</div><h2>" + esc(e.tajuk) +
      '</h2><p class="by">' + esc(T("by")) + esc(e.pena) + "</p>" + (e.isu ? '<p class="isu">' + esc(e.isu) + "</p>" : "") + "</section>" +
      ((e.tiada || []).length > 1 ? "" : '<section class="opener">' + poster(e, 4, T("ad")) + poster(e, 3, T("psa")) + "</section>") +
      (e.kredit ? '<p class="kredit">' + esc(T("kredit")) + esc(e.kredit) + "</p>" : "") +
      '<section class="stmt-wrap"><h3 class="sec">' + esc(T("stmt")) + '</h3><p class="stmt">' + esc(e.cat) + "</p></section>" +
      '<h3 class="sec">' + esc(T("journo")) + '</h3><section class="photos">' + journo(e, 0) + journo(e, 1) + "</section>" +
      voteBox(e) + shareBox(e);
  }

  function share(btn) {
    var url = btn.getAttribute("data-url"), title = btn.getAttribute("data-title");
    var st = app.querySelector(".share-st");
    if (navigator.share) {
      navigator.share({ title: title, url: url }).catch(function () {});
      return;
    }
    var done = function () { if (st) st.textContent = T("copied"); };
    if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, function () { if (st) st.textContent = url; });
    else if (st) st.textContent = url;
  }

  function render(first) {
    chrome();
    if (!data) return;
    if (kod) {
      if (current) { detail(current); if (first) window.scrollTo(0, 0); }
      else app.innerHTML = "<p>" + esc(T("notfound")) + ' <a href="' + (base || "./") + '">' + esc(T("back")) + "</a>.</p>";
    } else {
      home();
    }
  }

  function init(d) {
    data = d;
    list = d.pameran || [];
    if (kod) current = list.filter(function (x) { return x.kod === kod; })[0] || null;
    else order = shuffle(list);
    render(true);
  }

  document.addEventListener("click", function (ev) {
    var t = ev.target.closest("button");
    if (!t) return;
    if (t.getAttribute("data-lang")) {
      lang = t.getAttribute("data-lang");
      try { localStorage.setItem("bidik_lang", lang); } catch (e) {}
      render(false);
    } else if (t.hasAttribute("data-info")) {
      var id = t.getAttribute("data-box"), bx = document.getElementById(id);
      if (bx && !bx.hidden && t.getAttribute("aria-expanded") === "true") hideInfo(id); else showInfo(+t.getAttribute("data-info"), id);
    } else if (t.hasAttribute("data-close")) { hideInfo(t.getAttribute("data-close")); }
    else if (t.id === "reshuffle") { order = shuffle(list); refreshGrid(); }
    else if (t.id === "share") share(t);
    else if (t.hasAttribute("data-cat")) { filter = t.getAttribute("data-cat"); refreshGrid(); }
  });

  window.addEventListener("resize", placeHeader);
  chrome();
  counter();
  fetch(base + "data/pameran.json").then(function (r) {
    if (!r.ok) throw new Error(r.status);
    return r.json();
  }).then(init).catch(function () {
    app.innerHTML = "<p>" + esc(T("fail")) + "</p>";
  });
})();
