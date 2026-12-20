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
      meta1: "Pameran dibuka 21 Disember 2026 | Undian 22 Disember 2026 hingga 3 Januari 2027",
      nav_home: "Laman Utama", nav_all: "Semua Pameran", nav_about: "Tentang", nav_how: "Cara Mengundi", nav_report: "Aduan", nav_vote: "Undi Sekarang",
      how_h: "Cara mengundi",
      how: ["Pilih pameran yang anda mahu nilai.", "Tekan butang undi pada halaman pameran itu. Anda dibawa ke borang Google dan perlu log masuk dengan akaun Google.", "Nilaikan dua perkara dengan 1 hingga 5 bintang, iaitu Daya Tarikan Visual serta Impak dan Keterlibatan."],
      how_n: "Satu akaun Google, satu undian bagi setiap pameran. Undian dibuka 22 Disember 2026, jam 8.00 pagi, hingga 3 Januari 2027, jam 11.45 malam (waktu Malaysia).",
      yes: "Ya", bc_home: "Laman Utama", prev: "Pameran sebelumnya", next: "Pameran seterusnya", others: "Pameran lain",
      lb_x: "Tutup", lb_p: "Foto sebelumnya", lb_n: "Foto seterusnya", zoom: "Besarkan foto",
      menu: "Menu utama",
      tag: "Pameran foto dalam talian pelajar AK21903 Komunikasi Foto Digital, UMS. Konsep keunikan Sabah.",
      meta: "Pameran dibuka 21 Disember 2026<br>Undian pelawat 22 Disember 2026 hingga 3 Januari 2027",
      ft_h: "Tentang laman ini",
      ft_1: "Foto, kapsyen dan catatan ialah hak cipta jurugambar masing-masing. Jangan salin atau guna semula tanpa kebenaran. Pameran dipaparkan di bawah nama pena. Susunan paparan dirawakkan setiap kali laman dibuka.",
      ft_2: "Laman ini mengira bilangan lawatan tanpa kuki dan tanpa mengumpul data peribadi pelawat.",
      aduan: "Hantar aduan atau permintaan buang foto", aduan2: "(tindakan dalam 24 jam).",
      aduan0: "Untuk aduan atau permintaan buang foto, hubungi pensyarah kursus.",
      banner: "<b>Data contoh.</b> Semua pameran, nama pena dan foto di sini ialah contoh untuk menguji laman. Bukan karya pelajar.",
      about_h: "Tentang BIDIK Cerita Kita", ref_h: "Rujukan",
      about: [
        "BIDIK Cerita Kita ialah pameran foto dalam talian oleh pelajar kursus AK21903 Komunikasi Foto Digital, Program Komunikasi, Fakulti Sains Sosial dan Kemanusiaan, Universiti Malaysia Sabah, Semester 1 Sesi 2026/2027.",
        "Setiap pelajar memilih satu daripada enam tema yang ditetapkan, iaitu flora dan fauna, budaya, cara hidup, kraf, makanan dan motif etnik, lalu menampilkan keunikan Sabah melalui tema itu. Dalam penapis, tema Budaya menghimpunkan warisan dan tradisi, cara hidup, kraf, makanan dan motif etnik, selaras dengan pengertian budaya yang merangkumi amalan, ekspresi, pengetahuan dan kemahiran sesebuah masyarakat (Tylor, 1871/2010; UNESCO, 2003). Kisahnya disampaikan melalui dua foto kewartawanan. Setiap pelajar turut menghasilkan iklan khidmat masyarakat dan iklan pameran.",
        "Pameran ini memberi pelajar pengalaman sebenar mempamerkan karya kepada khalayak umum, bukan hanya kepada pensyarah. Pelawat boleh menilai pameran melalui undian dari 22 Disember 2026 hingga 3 Januari 2027.",
        "Semua karya dipaparkan di bawah nama pena. Individu dalam foto telah memberi kebenaran kepada jurugambar."],
      hero: "Foto pembuka", eyebrow: "Pameran foto dalam talian", go: "Lihat pameran", lensa: "Sabah dalam lensa", lensa_n: "Foto-foto ini dirakam oleh pensyarah kursus pada 2018, dari Bukit Perahu dan Kundasang hingga Likas. Setiap satunya hanya sudut kecil Sabah, namun bersama-sama ia menunjukkan betapa kaya dan uniknya tempat kita untuk diceritakan. Itulah semangat BIDIK Cerita Kita, iaitu membidik keunikan Sabah dengan lensa sendiri. Klik foto untuk membaca kisah di sebaliknya.", info: "Tentang foto ini", src: "Sumber", close: "Tutup",
      sec: "Pameran pelajar", all: "Semua", filt: "Tapis mengikut tema", shuffle: "Susun semula secara rawak",
      note: " pameran. Susunan paparan dirawakkan setiap kali laman dibuka. Tema digunakan untuk menapis paparan dan tidak dinilai.",
      none: "Tiada pameran dalam tema ini.", grp: "Budaya", sub_all: "Semua budaya", sub_bud: "Warisan dan tradisi",
      themes: THEMES,
      back: "Kembali ke semua pameran", by: "Oleh ",
      ad: "Iklan Pameran", psa: "Iklan Khidmat Masyarakat (PSA)", kredit: "Kredit reka bentuk. ",
      stmt: "Catatan Pameran", journo: "Foto Kewartawanan", foto: "Foto ",
      rows: ["Peranti", "Kepekaan cahaya (ISO)", "Kelajuan pengatup (shutter speed)", "Bukaan (aperture)", "Tarikh", "Lokasi", "Suntingan dibuat"],
      v_h: "Undi pameran ini", v_lead: "Undian anda berdasarkan dua foto kewartawanan di atas.",
      v_fine: "Anda dibawa ke borang Google dan perlu log masuk dengan akaun Google. Nilaikan dua perkara dengan 1 hingga 5 bintang, iaitu Daya Tarikan Visual serta Impak dan Keterlibatan. Satu akaun Google, satu undian bagi setiap pameran. Pelajar tidak boleh mengundi pameran sendiri. Markah dikira daripada purata bintang, bukan bilangan undian. E-mel anda hanya digunakan untuk menyemak undian pendua dan dipadam selepas markah dimuktamadkan.",
      v_btn: "Undi pameran ini", v_before: "Undian dibuka pada 22 Disember 2026, jam 8.00 pagi (waktu Malaysia).",
      v_after: "Undian telah ditutup pada 3 Januari 2027. Terima kasih kepada semua pengundi.",
      v_nourl: "Pautan borang undian belum ditetapkan.",
      v_prev: "Mod pratonton. Butang ini hanya kelihatan dalam tempoh undian apabila laman dibuka kepada umum.",
      share: "Kongsi pameran ini", copied: "Pautan disalin. Tampal di WhatsApp atau media sosial.", copy: "Salin pautan ini",
      notfound: "Pameran ini tidak ditemui.", fail: "Data pameran tidak dapat dimuatkan. Cuba muat semula halaman."
    },
    en: {
      meta1: "Exhibition opens 21 December 2026 | Voting 22 December 2026 to 3 January 2027",
      nav_home: "Home", nav_all: "All Exhibitions", nav_about: "About", nav_how: "How to Vote", nav_report: "Report", nav_vote: "Vote Now",
      how_h: "How to vote",
      how: ["Choose the exhibition you want to rate.", "Press the vote button on that exhibition's page. You will be taken to a Google form and need to sign in with a Google account.", "Rate two things from 1 to 5 stars, namely Visual Appeal and Impact and Engagement."],
      how_n: "One Google account, one vote per exhibition. Voting runs from 22 December 2026, 8.00 am, to 3 January 2027, 11.45 pm (Malaysia time).",
      yes: "Yes", bc_home: "Home", prev: "Previous exhibition", next: "Next exhibition", others: "More exhibitions",
      lb_x: "Close", lb_p: "Previous photo", lb_n: "Next photo", zoom: "Enlarge photo",
      menu: "Main menu",
      tag: "Online photo exhibition by AK21903 Digital Photo Communication students, UMS. Concept: the uniqueness of Sabah.",
      meta: "Exhibition opens 21 December 2026<br>Visitor voting 22 December 2026 to 3 January 2027",
      ft_h: "About this site",
      ft_1: "Photos, captions and statements are the copyright of their photographers. Do not copy or reuse them without permission. Exhibitions are shown under pen names. The display order is shuffled each time the site loads.",
      ft_2: "This site counts visits without cookies and without collecting visitors' personal data.",
      aduan: "Send a complaint or a photo removal request", aduan2: "(action within 24 hours).",
      aduan0: "For complaints or photo removal requests, contact the course lecturer.",
      banner: "<b>Sample data.</b> All exhibitions, pen names and photos here are samples for testing the site. They are not student work.",
      about_h: "About BIDIK Cerita Kita", ref_h: "References",
      about: [
        "BIDIK Cerita Kita is an online photo exhibition by students of AK21903 Digital Photo Communication, Communication Programme, Faculty of Social Sciences and Humanities, Universiti Malaysia Sabah, Semester 1 of the 2026/2027 session.",
        "Each student chose one of six set themes, namely flora and fauna, culture, way of life, craft, food and ethnic motifs, and used it to show the uniqueness of Sabah. In the filter, the Culture theme groups heritage and tradition, way of life, craft, food and ethnic motifs, in line with an understanding of culture that covers the practices, expressions, knowledge and skills of a society (Tylor, 1871/2010; UNESCO, 2003). The story is told through two photojournalism photos. Each student also produced a public service announcement and an exhibition advertisement.",
        "The exhibition gives students real experience of presenting their work to the public, not only to their lecturer. Visitors can rate the exhibitions by voting from 22 December 2026 to 3 January 2027.",
        "All works are shown under pen names. People who appear in the photos gave their permission to the photographers."],
      hero: "Opening photo", eyebrow: "Online photo exhibition", go: "See the exhibitions", lensa: "Sabah through the lens", lensa_n: "These photos were taken by the course lecturer in 2018, from Bukit Perahu and Kundasang to Likas. Each is only a small corner of Sabah, yet together they show how rich and unique our place is to tell stories about. That is the spirit of BIDIK Cerita Kita, which is to aim at the uniqueness of Sabah through our own lens. Click a photo to read the story behind it.", info: "About this photo", src: "Sources", close: "Close",
      sec: "Student exhibitions", all: "All", filt: "Filter by theme", shuffle: "Shuffle again",
      note: " exhibitions. The display order is shuffled each time the site loads. Themes are for filtering only and are not assessed.",
      none: "No exhibitions in this theme.", grp: "Culture", sub_all: "All culture", sub_bud: "Heritage and tradition",
      themes: ["Flora and fauna", "Culture", "Way of life", "Craft", "Food", "Ethnic motifs"],
      back: "Back to all exhibitions", by: "By ",
      ad: "Exhibition Advertisement", psa: "Public Service Announcement (PSA)", kredit: "Design credits. ",
      stmt: "Exhibition Statement", journo: "Photojournalism", foto: "Photo ",
      rows: ["Device", "ISO", "Shutter speed", "Aperture", "Date", "Location", "Edits made"],
      v_h: "Vote for this exhibition", v_lead: "Your vote is based on the two photojournalism photos above.",
      v_fine: "You will be taken to a Google form and need to sign in with a Google account. Rate two things from 1 to 5 stars, namely Visual Appeal and Impact and Engagement. One Google account, one vote per exhibition. Students may not vote for their own exhibition. Marks use the average star rating, not the number of votes. Your email is used only to check for duplicate votes and is deleted once marks are final.",
      v_btn: "Vote for this exhibition", v_before: "Voting opens on 22 December 2026 at 8.00 am (Malaysia time).",
      v_after: "Voting closed on 3 January 2027. Thank you to everyone who voted.",
      v_nourl: "The voting form link has not been set.",
      v_prev: "Preview mode. This button only shows during the voting period once the site is public.",
      share: "Share this exhibition", copied: "Link copied. Paste it into WhatsApp or social media.", copy: "Copy this link",
      notfound: "This exhibition was not found.", fail: "The exhibition data could not be loaded. Try reloading the page."
    }
  };

  var lang = "ms";
  try { var sv = localStorage.getItem("bidik_lang"); if (L[sv]) lang = sv; } catch (e) {}
  // TEKS: config.js boleh menindih teks antara muka (digunakan oleh laman Seksyen 701). Seksyen 1 tiada TEKS.
  if (C.TEKS) { Object.keys(C.TEKS).forEach(function (lg) { if (L[lg]) Object.keys(C.TEKS[lg]).forEach(function (k) { L[lg][k] = C.TEKS[lg][k]; }); }); }
  function T(k) { return (L[lang] && L[lang][k] != null) ? L[lang][k] : L.ms[k]; }
  function themeLabel(t) { var i = THEMES.indexOf(t); return i > -1 ? T("themes")[i] : t; }

  var filter = "", subf = "";
  var BUD = ["Budaya", "Cara hidup", "Kraf", "Makanan", "Motif etnik"];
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
    var nv = document.getElementById("nav"), h = base || "./";
    if (nv) {
      nv.setAttribute("aria-label", T("menu"));
      nv.innerHTML = '<a href="' + h + '" class="nav-home">' + esc(T("nav_home")) + '</a><a href="' + h + '#pameran">' + esc(T("nav_all")) + '</a><a href="' + h + '#tentang">' + esc(T("nav_about")) + '</a><a href="' + h + '#cara">' + esc(T("nav_how")) + "</a>" +
        (C.ADUAN_URL ? '<a href="' + esc(C.ADUAN_URL) + '" target="_blank" rel="noopener">' + esc(T("nav_report")) + "</a>" : "") +
        '<a class="vote-link" href="' + h + '#pameran">' + esc(T("nav_vote")) + "</a>";
    }
    var fl = document.getElementById("flinks");
    if (fl) fl.innerHTML = '<a href="' + h + '#pameran">' + esc(T("nav_all")) + '</a><a href="' + h + '#tentang">' + esc(T("nav_about")) + '</a><a href="' + h + '#cara">' + esc(T("nav_how")) + "</a>";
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
      '<h1 class="cover-h">BIDIK Cerita Kita</h1><p class="cover-tag">' + esc(T("tag")) + "</p>" +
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
    return '<section class="about" id="tentang" aria-labelledby="ab"><h2 id="ab">' + esc(T("about_h")) + "</h2>" +
      T("about").map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
      '<h3 class="refh">' + esc(T("ref_h")) + "</h3>" +
      '<p class="ref">Tylor, E. B. (2010). <i>Primitive culture: Researches into the development of mythology, philosophy, religion, art, and custom</i> (Vol. 1). Cambridge University Press. (Original work published 1871)</p>' +
      '<p class="ref">UNESCO. (2003). <i>Convention for the safeguarding of the intangible cultural heritage</i>. <a href="https://ich.unesco.org/en/convention" target="_blank" rel="noopener">https://ich.unesco.org/en/convention</a></p></section>';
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

  function how() {
    return '<section class="how" id="cara" aria-labelledby="hw"><h2 id="hw" class="sec">' + esc(T("how_h")) + "</h2><ol>" +
      T("how").map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ol><p class=\"note\">" + esc(T("how_n")) + "</p></section>";
  }

  function reveal() {
    var cs = app.querySelectorAll(".card");
    if (!("IntersectionObserver" in window) || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    Array.prototype.forEach.call(cs, function (c) { c.classList.add("rv"); io.observe(c); });
  }

  function cardsHtml() {
    var cards = order.filter(function (e) { return !filter || (filter === "BUDAYA" ? (BUD.indexOf(e.kat) > -1 && (!subf || e.kat === subf)) : e.kat === filter); }).map(function (e) {
      return '<a class="card" href="' + base + "pameran/" + esc(e.kod) + '.html"><img src="' + img(e.kod, 1, true) +
        '" alt="' + esc(e.foto[0].kapsyen) + '" loading="lazy"><span class="body"><span class="kod">' + esc(e.kod) + " | " + esc(themeLabel(e.kat)) +
        "</span><h3>" + esc(e.tajuk) + "</h3><p>" + esc(e.pena) + "</p></span></a>";
    }).join("");
    return cards || "<p>" + esc(T("none")) + "</p>";
  }

  function chipsHtml() {
    function chip(attr, val, label, on) {
      return '<button class="chip" type="button" ' + attr + '="' + esc(val) + '" aria-pressed="' + on + '">' + esc(label) + "</button>";
    }
    var top = chip("data-cat", "", T("all"), filter === "") + chip("data-cat", "Flora dan fauna", themeLabel("Flora dan fauna"), filter === "Flora dan fauna") +
      chip("data-cat", "BUDAYA", T("grp"), filter === "BUDAYA");
    if (filter !== "BUDAYA") return top;
    var sub = chip("data-sub", "", T("sub_all"), subf === "");
    BUD.forEach(function (c) { sub += chip("data-sub", c, c === "Budaya" ? T("sub_bud") : themeLabel(c), subf === c); });
    return top + '<div class="subchips" role="group">' + sub + "</div>";
  }

  function home() {
    var hasCover = !!(C.SAMPUL && C.SAMPUL.src);
    body.classList.toggle("is-home", hasCover);
    app.innerHTML = cover() + about() + how() + strip() + bio() +
      '<h2 class="sec" id="pameran">' + esc(T("sec")) + "</h2>" +
      '<div class="tools"><div class="chips" role="group" aria-label="' + esc(T("filt")) + '">' + chipsHtml() +
      '</div><span class="spacer"></span><button type="button" id="reshuffle">' + esc(T("shuffle")) + "</button></div>" +
      '<p class="note">' + list.length + esc(T("note")) + "</p>" +
      '<div class="grid" id="grid">' + cardsHtml() + "</div>";
    var jl = document.getElementById("jalur"); if (jl) jl.innerHTML = "";
    placeHeader(); reveal();
  }

  function refreshGrid() {
    var g = document.getElementById("grid");
    var ch = app.querySelector(".chips");
    if (g) g.innerHTML = cardsHtml();
    if (ch) ch.innerHTML = chipsHtml();
    reveal();
  }

  // ---------- halaman pameran ----------

  var voteUrl = "";
  var lbItems = [];

  function voteBox(e) {
    var now = Date.now();
    var buka = Date.parse(C.BUKA), tutup = Date.parse(C.TUTUP);
    var st, btn = "";
    var url = "";
    voteUrl = "";
    if (C.VOTE_URL) {
      url = C.VOTE_URL + (C.VOTE_URL.indexOf("?") > -1 ? "&" : "?") + (C.VOTE_ENTRY ? encodeURIComponent(C.VOTE_ENTRY) + "=" + encodeURIComponent(e.kod) : "");
    }
    if (!C.PRATONTON && now < buka) st = T("v_before");
    else if (!C.PRATONTON && now >= tutup) st = T("v_after");
    else if (!url) st = T("v_nourl");
    else {
      voteUrl = url;
      btn = '<a class="btn primary big" href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(T("v_btn")) + "</a>";
      st = C.PRATONTON ? T("v_prev") : "";
    }
    return '<section class="vote" aria-labelledby="vt"><div class="vote-txt"><h2 id="vt" class="sec">' + esc(T("v_h")) + "</h2>" +
      '<p class="lead"><b>' + esc(T("v_lead")) + "</b></p>" +
      '<p class="fine">' + esc(T("v_fine")) + "</p>" +
      (st ? '<p class="status">' + esc(st) + "</p>" : "") + "</div>" + (btn ? '<div class="vote-act">' + btn + "</div>" : "") + "</section>";
  }

  function pager(e) {
    var all = list.slice().sort(function (a, b) { return a.kod < b.kod ? -1 : 1; });
    var i = all.map(function (x) { return x.kod; }).indexOf(e.kod);
    var pv = i > 0 ? all[i - 1] : null, nx = i > -1 && i < all.length - 1 ? all[i + 1] : null;
    return '<nav class="pn" aria-label="' + esc(T("others")) + '">' +
      (pv ? '<a href="' + pageUrl(pv.kod) + '" rel="prev">← ' + esc(T("prev")) + "</a>" : "<span></span>") +
      '<span class="pn-mid"><button type="button" class="btn" id="share" data-url="' + esc(pageUrl(e.kod)) + '" data-title="' + esc(e.tajuk + " | BIDIK Cerita Kita") + '">' + esc(T("share")) + '</button><span class="share-st" aria-live="polite"></span></span>' +
      (nx ? '<a href="' + pageUrl(nx.kod) + '" rel="next">' + esc(T("next")) + " →</a>" : "<span></span>") + "</nav>";
  }

  function zoomBtn(e, n, f, cls) {
    var idx = lbItems.length;
    lbItems.push({ src: img(e.kod, n, false), alt: f.kapsyen });
    return '<button type="button" class="zoomb ' + (cls || "") + '" data-zoom="' + idx + '" aria-label="' + esc(T("zoom")) + '"><img src="' + img(e.kod, n, false) + '" alt="' + esc(f.kapsyen) + '"' + (n > 2 ? ' loading="lazy"' : "") + "></button>";
  }

  function poster(e, n, label) {
    if ((e.tiada || []).indexOf(n) > -1) return "";
    return '<figure class="poster"><span class="genre">' + esc(label) + "</span>" + zoomBtn(e, n, e.foto[n - 1], "") + "</figure>";
  }

  // Sesetengah pelajar menyalin nama medan daripada templat ke dalam jawapan ("ISO 64", "Kapsyen Kota Kinabalu").
  // Nama medan di hadapan dibuang semasa paparan sahaja. Data asal tidak diubah.
  var LABRE = {
    peranti: /^\s*peranti\s*[:\-\u2013.]?\s*/i, iso: /^\s*iso\s*[:\-\u2013.]?\s*/i,
    pengatup: /^\s*(kelajuan\s+pengatup|pengatup|kelajuan)\s*[:\-\u2013.]?\s*/i, bukaan: /^\s*bukaan\s*[:\-\u2013.]?\s*/i,
    tarikh: /^\s*tarikh\s*[:\-\u2013.]?\s*/i, lokasi: /^\s*lokasi\s*[:\-\u2013.]?\s*/i,
    suntingan: /^\s*suntingan(\s+dibuat)?\s*[:\-\u2013.]?\s*/i, kapsyen: /^\s*kapsyen\s*[:\-\u2013.]?\s*/i
  };
  var MON = { jan: 0, januari: 0, january: 0, feb: 1, februari: 1, february: 1, mar: 2, mac: 2, march: 2, apr: 3, april: 3, may: 4, mei: 4,
    jun: 5, june: 5, jul: 6, julai: 6, july: 6, aug: 7, ogos: 7, august: 7, sep: 8, sept: 8, september: 8, oct: 9, okt: 9, october: 9, okt_: 9,
    nov: 10, november: 10, dec: 11, dis: 11, december: 11, disember: 11 };
  var MONN = { ms: ["Januari", "Februari", "Mac", "April", "Mei", "Jun", "Julai", "Ogos", "September", "Oktober", "November", "Disember"],
    en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"] };
  function longDate(d, m, y) {
    y = +y; if (y < 100) y += 2000;
    if (m < 0 || m > 11 || d < 1 || d > 31) return null;
    return +d + " " + MONN[lang][m] + " " + y;
  }
  // Seragamkan bentuk tulisan sahaja. Nilai yang tidak sepadan dengan corak yang jelas dibiarkan seperti ditulis pelajar.
  function norm(k, v) {
    var m, t = String(v).trim();
    if (k === "pengatup") {
      if ((m = t.match(/^1\s*\/\s*(\d{1,5})\s*(?:s|sec|secs|saat|second|seconds)?\.?$/i))) return "1/" + m[1] + " s";
      if ((m = t.match(/^(\d+(?:\.\d+)?)\s*(?:s|sec|secs|saat|second|seconds)$/i))) return m[1] + " s";
    } else if (k === "bukaan") {
      if ((m = t.match(/^(?:[fF\u0192]\s*)*\/?\s*(\d+(?:\.\d+)?)$/))) return "f/" + m[1];
    } else if (k === "peranti") {
      return t.replace(/\biphone\s*(\d)/ig, "iPhone $1").replace(/\biphone\b/ig, "iPhone");
    } else if (k === "tarikh") {
      if ((m = t.match(/^(\d{1,2})\s*[\/.\-]\s*(\d{1,2})\s*[\/.\-]\s*(\d{2,4})$/))) return longDate(m[1], +m[2] - 1, m[3]) || t;
      if ((m = t.match(/^(\d{1,2})\s+([A-Za-z]+)\.?\s+(\d{4})$/)) && MON[m[2].toLowerCase()] != null) return longDate(m[1], MON[m[2].toLowerCase()], m[3]);
      if ((m = t.match(/^([A-Za-z]+)\s+(\d{1,2}),?\s+(\d{4})$/)) && MON[m[1].toLowerCase()] != null) return longDate(m[2], MON[m[1].toLowerCase()], m[3]);
    }
    return t;
  }
  // Satu medan kadang-kadang mengandungi nilai untuk beberapa foto ("FOTO 1 - 20 FOTO 2 - 50") atau teks medan lain yang tersalin.
  function perFoto(r, idx) {
    var re = /FOTO\s*(\d)\s*[-\u2013:]?\s*([^]*?)(?=\s*FOTO\s*\d|$)/gi, m, got = {}, n = 0;
    while ((m = re.exec(r))) { got[m[1]] = m[2].trim(); n++; }
    return n && got[idx + 1] ? got[idx + 1] : r;
  }
  function clean(k, v, idx) {
    if (!v) return "";
    var r = String(v);
    if (idx != null && /FOTO\s*\d/i.test(r)) r = perFoto(r, idx).replace(/^(?:ISO|f\/?)\s*/i, k === "iso" ? "" : "$&");
    r = LABRE[k] ? r.replace(LABRE[k], "") : r;
    if (k === "iso") {
      var mi = r.match(/^(\d{2,5})\s+(.*)$/);
      if (mi && (/^(kelajuan|1\s*\/)/i.test(mi[2]) || mi[2].replace(/[\s,]/g, "") === mi[1])) r = mi[1];
    }
    if (!r && k === "suntingan") return T("yes");
    return r && k !== "kapsyen" ? norm(k, r) : r;
  }

  function journo(e, i) {
    var f = e.foto[i];
    var lab = T("rows");
    var rows = ROWS.map(function (k, j) {
      var v = clean(k, f[k], i);
      return v ? "<div><dt>" + esc(lab[j]) + "</dt><dd>" + esc(v) + "</dd></div>" : "";
    }).join("");
    return '<article class="photo ' + (i % 2 ? "rev" : "") + '"><div class="frame">' + zoomBtn(e, i + 1, f, "") + '</div><div class="ptxt"><span class="genre">' + esc(T("foto")) + (i + 1) +
      '</span><p class="cap">' + esc(clean("kapsyen", f.kapsyen)) + '</p><dl class="tech">' + rows + "</dl></div></article>";
  }

  function jalur(e) {
    var el = document.getElementById("jalur");
    if (!el) return;
    var pool = shuffle(list.filter(function (x) { return x.kod !== e.kod; })).slice(0, 6);
    el.innerHTML = pool.length ? '<div class="jalur" aria-label="' + esc(T("others")) + '">' + pool.map(function (x) {
      return '<a href="' + pageUrl(x.kod) + '" title="' + esc(x.tajuk) + '"><img src="' + img(x.kod, 1, true) + '" alt="' + esc(x.tajuk) + '" loading="lazy"></a>';
    }).join("") + "</div>" : "";
  }

  function detail(e) {
    document.title = e.tajuk + " | " + e.pena + " | BIDIK Cerita Kita";
    lbItems = [];
    var h = base || "./";
    var ps = (e.tiada || []).length > 1 ? "" : poster(e, 4, T("ad")) + poster(e, 3, T("psa"));
    var np = (ps.match(/<figure/g) || []).length;
    var phtml = journo(e, 0) + journo(e, 1);
    var intro = '<section class="intro n' + np + '">' + (np ? '<div class="posters">' + ps + "</div>" : "") +
      '<div class="stmt-wrap"><h2 class="sec">' + esc(T("stmt")) + '</h2><p class="stmt">' + esc(e.cat) + "</p>" +
      (e.kredit ? '<p class="kredit">' + esc(T("kredit")) + esc(e.kredit) + "</p>" : "") + "</div></section>";
    var vb = voteBox(e);
    app.innerHTML = '<nav class="crumb" aria-label="Breadcrumb"><a href="' + h + '">' + esc(T("bc_home")) + '</a> <span aria-hidden="true">›</span> <a href="' + h + '#pameran">' + esc(themeLabel(e.kat)) + '</a> <span aria-hidden="true">›</span> <span>' + esc(e.kod) + "</span></nav>" +
      '<section class="ex-head"><h1>' + esc(e.tajuk) + '</h1><p class="by"><span class="kat">' + esc(themeLabel(e.kat)) + "</span> " + esc(T("by")) + "<b>" + esc(e.pena) + "</b> | " + esc(e.kod) + "</p>" +
      (e.isu ? '<p class="isu">' + esc(e.isu) + "</p>" : "") + "</section>" +
      intro +
      '<h2 class="sec ruled">' + esc(T("journo")) + '</h2><section class="photos">' + phtml + "</section>" +
      vb + pager(e) +
      (voteUrl ? '<div class="votebar"><a class="btn primary" href="' + esc(voteUrl) + '" target="_blank" rel="noopener">' + esc(T("v_btn")) + "</a></div>" : "");
    body.classList.toggle("has-votebar", !!voteUrl);
    jalur(e);
  }

  // ---------- lightbox ----------
  var lbi = 0;
  function lbEnsure() {
    var d = document.getElementById("lb");
    if (d) return d;
    d = document.createElement("dialog");
    d.id = "lb";
    d.className = "lb";
    d.innerHTML = '<button type="button" class="lb-x" data-lb="x"></button><button type="button" class="lb-n lb-p" data-lb="p">‹</button><figure><img alt=""></figure><button type="button" class="lb-n lb-nx" data-lb="n">›</button>';
    d.addEventListener("click", function (ev) { if (ev.target === d) d.close(); });
    document.body.appendChild(d);
    return d;
  }
  function lbShow(i) {
    var d = lbEnsure(), it = lbItems[i];
    if (!it) return;
    lbi = i;
    d.querySelector("img").src = it.src;
    d.querySelector("img").alt = it.alt;
    d.querySelector(".lb-x").textContent = T("lb_x");
    d.querySelector(".lb-p").setAttribute("aria-label", T("lb_p"));
    d.querySelector(".lb-nx").setAttribute("aria-label", T("lb_n"));
    d.querySelector(".lb-p").hidden = d.querySelector(".lb-nx").hidden = lbItems.length < 2;
    if (!d.open) { if (d.showModal) d.showModal(); else d.setAttribute("open", ""); }
  }
  document.addEventListener("keydown", function (ev) {
    var d = document.getElementById("lb");
    if (!d || !d.open) return;
    if (ev.key === "ArrowRight") lbShow((lbi + 1) % lbItems.length);
    else if (ev.key === "ArrowLeft") lbShow((lbi - 1 + lbItems.length) % lbItems.length);
  });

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
    if (t.hasAttribute("data-zoom")) { lbShow(+t.getAttribute("data-zoom")); return; }
    if (t.hasAttribute("data-lb")) {
      var k = t.getAttribute("data-lb"), dl = document.getElementById("lb");
      if (k === "x") dl.close(); else if (k === "n") lbShow((lbi + 1) % lbItems.length); else lbShow((lbi - 1 + lbItems.length) % lbItems.length);
      return;
    }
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
    else if (t.hasAttribute("data-cat")) { filter = t.getAttribute("data-cat"); subf = ""; refreshGrid(); }
    else if (t.hasAttribute("data-sub")) { subf = t.getAttribute("data-sub"); refreshGrid(); }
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
