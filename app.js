/* OSAKA BAR GUIDE — app logic (vanilla JS, no dependencies) */
(function () {
  "use strict";

  var PLACES = window.OSAKA_BAR_PLACES || [];
  var DISTRICTS = {
    yodoyabashi: { label: "요도야바시", en: "YODOYABASHI", img: "img/bar-sou.jpg", desc: "에도보리·히라노마치 카운터 바와 40층 스카이 바, 19:30 카라오케 바" },
    kitashinchi: { label: "기타신지", en: "KITASHINCHI", img: "img/bar-kadom.jpg", desc: "정통 바·위스키·재즈·다이닝 바·점술 바 — 오사카 대표 어른의 밤거리" },
    namba: { label: "도톤보리·난바", en: "DOTONBORI · NAMBA", img: "img/bar-heaven.jpg", desc: "일찍 여는 LP·재즈 바·칵테일 바, 히가시신사이바시 한국어 토킹바 7곳" }
  };
  var CATS = {
    bar: { label: "바 · 칵테일", cls: "cat-bar" },
    talking: { label: "토킹바", cls: "cat-talking" }
  };
  var MOODS = {
    early: "일찍 오픈(16~19시)",
    jazz: "재즈·LP",
    whisky: "위스키",
    karaoke: "노래방·다트",
    korean: "한국어 가능",
    girls: "걸즈바",
    mystic: "점술·이색"
  };
  var TIMES = { early: "이른 저녁(16~19시)", night: "밤·심야(20시+)", late: "새벽 영업" };
  var FAV_KEY = "osaka_bar_guide_favs_v1";

  var courses = [
    {
      id: "c1", n: "COURSE 01", t: "이른 저녁~심야 난바 코스", s: "난바·신사이바시 · 16:00~05:00",
      title: "이른 저녁부터 심야까지 — 난바 바 호핑 코스",
      meta: "난바~신사이바시 도보권 · 한국어 토킹바는 20:00~21:00 오픈 · 식사는 전체 가이드 참고",
      steps: [
        { time: "16:00", slug: "bar-seven", place: "바 세븐 (Bar Seven)", note: "16:00 오픈. 재즈·80년대 LP가 흐르는 3층 조용한 바. 화~일 16:00~23:00(월 휴무), 커버차지 있음(에다마메 제공)." },
        { time: "17:30", slug: "cocktail-machine", place: "Cocktail Machine", note: "자판기 문 뒤 숨은 칵테일 바. 매일 17:00~01:00. 칵테일 ¥380, 자리세 약 ¥330~350 별도." },
        { time: "18:30", slug: "auns", place: "auns (オンス)", note: "15:00 오픈이라 이른 저녁부터 가능 — 월·수~일 15:00~03:00(화 휴무). 대안: 7up bar & cafe(11:00~02:00/03:00)." },
        { time: "21:00", slug: "bar-heaven", place: "한국바 HEAVEN / MOON / SARANG", note: "한국어 스태프 토킹바. 세 곳 모두 매일 21:00~05:00, 예약 불필요. HEAVEN은 카라오케·다트 무료, MOON은 시샤 라운지, SARANG은 금연·대화 특화." },
        { time: "23:30", slug: "bar-b", place: "한국바 Bar B (20:00~06:00)", note: "더 늦게까지 붐비는 코리안 바. 대안: Fairy Namba(18:00~05:00) 또는 Bar B·barcode로 새벽까지." }
      ],
      foot: "새벽까지 이어가려면 Korean bar barcode(월~토 20:00~08:00, 일 22:00~06:00) · 7up bar & cafe(02:00~03:00까지) · Fairy Namba(05:00까지). 이른 저녁엔 토킹바가 아직 안 열어요(20:00~22:00 오픈)."
    },
    {
      id: "c2", n: "COURSE 02", t: "기타신지 어른의 밤 코스", s: "기타신지·도지마 · 16:00~03:00",
      title: "어른의 밤 — 기타신지 위스키·재즈·다이닝 바 코스",
      meta: "기타신지~도지마 도보권 · 바는 자리세(차지)가 있을 수 있어요",
      steps: [
        { time: "16:00", slug: "bar-uk", place: "Bar UK", note: "16:00 오픈(토 14:00) — 평일 16:00~22:00 / 토 14:00~19:30, 일요일 휴무. 이른 저녁 첫 잔." },
        { time: "17:30", slug: "bar-kadom", place: "Bar KADOM", note: "3층 정통 바. 월 17:00 / 화·금 18:00 / 수·목 17:00 / 토 20:00 오픈, 일요일 휴무. Google 5.0." },
        { time: "19:00", slug: "whisky-parkmore", place: "Whisky Bar Parkmore", note: "위스키 전문 바 — 월~금 17:00~01:00 / 토 17:00~00:00, 일요일 휴무." },
        { time: "20:30", slug: "crescent", place: "Crescent", note: "2층 재즈 바에서 조용히 음악과 한잔. 월~토 18:00~00:00, 일요일 휴무." },
        { time: "22:00", slug: "orange-kitashinchi", place: "北新地 ORANGE", note: "다이닝·아뮤즈먼트 바, 다트·카라오케 무료 — 월~금 19:00~04:00 / 토 19:00~01:00, 일요일 휴무. 카운터 차지 ¥1,000·플로어 ¥800, 0시 이후 10% 할증(공식)." },
        { time: "23:30", slug: "uranaibar-momo", place: "키타신치 점술 바 momo", note: "四柱推命 10분이 포함된 점술 바 — 월~토 20:00~03:00(일 휴무). 전화 예약 요청." }
      ],
      foot: "다른 조합: Craftman(월~토 18:00~03:00, 일 휴무, Google 4.9)이나 Bar Sou(월~토 18:00~02:00, 에도보리)로 바꿔도 좋아요."
    },
    {
      id: "c3", n: "COURSE 03", t: "한국어 토킹바 비교 한눈에", s: "히가시신사이바시 7곳 · 20:00~08:00",
      title: "한국어 토킹바 7곳 비교 — HEAVEN · MOON · SARANG · Bar B · CLASS · barcode · Queen",
      meta: "모두 히가시신사이바시 · 20:00~22:00 오픈 · 대부분 21:00 오픈 · 예약 불필요 안내",
      compare: [
        { slug: "bar-heaven", feat: "한국어·일본어 가능한 한국인 스태프. 카라오케·다트 무료, 예약 불필요. Google 4.9(2,800+)." },
        { slug: "bar-moon", feat: "한국바×시샤 라운지. K-POP과 카라오케. 시샤 별도 · 예약 불필요." },
        { slug: "bar-sarang", feat: "완전 금연·카라오케 없는 대화 특화 한국바. 카운터 중심이라 혼자·여성 혼술에 좋아요." },
        { slug: "bar-b", feat: "20:00~06:00 늦게까지 붐비는 코리안 바. 1인 ¥4,000~5,000대(리뷰 기준). Google 4.9(1,900+)." },
        { slug: "bar-class", feat: "한국어 스태프와 수다. 월~토 20:00~05:00, 일요일 휴무." },
        { slug: "bar-barcode", feat: "20:00~08:00 — 아침까지 여는 코리안 바. 일요일은 22:00~06:00." },
        { slug: "bar-queen", feat: "한국 걸즈바 — 캐스트와 대화하는 미니 럭셔리 바. 월~토 22:00~05:00, 일요일 휴무." }
      ],
      foot: "HEAVEN·MOON·SARANG은 매일 21:00~05:00, Bar B·CLASS·barcode는 20:00 오픈, Queen은 22:00 오픈이에요. 모두 예약 불필요 안내지만 연말에는 변동될 수 있으니 인스타·구글맵을 확인하세요."
    }
  ];

  var state = { district: "all", cat: "all", mood: "all", time: "all", q: "", favOnly: false };
  var favs = {};
  try { favs = JSON.parse(localStorage.getItem(FAV_KEY) || "{}") || {}; } catch (e) { favs = {}; }

  function $(s, r) { return (r || document).querySelector(s); }
  function $all(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function byId(slug) { for (var i = 0; i < PLACES.length; i++) if (PLACES[i].slug === slug) return PLACES[i]; return null; }
  function saveFavs() { try { localStorage.setItem(FAV_KEY, JSON.stringify(favs)); } catch (e) {} }
  function favCount() { var n = 0; for (var k in favs) if (favs[k]) n++; return n; }

  var toastTimer = null;
  function toast(msg) {
    var el = $("#toast"); if (!el) return;
    el.textContent = msg; el.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { el.classList.remove("show"); }, 1900);
  }

  /* ---------- card rendering ---------- */
  function moodBadges(p) {
    return (p.moods || []).map(function (m) {
      return '<span class="badge mood mood-' + esc(m) + '">' + esc(MOODS[m] || m) + "</span>";
    }).join("");
  }

  function cardHTML(p, i) {
    var d = DISTRICTS[p.district], c = CATS[p.cat];
    var isFav = !!favs[p.slug];
    var closedHighlight = p.closed && p.closed !== "연중무휴" && p.closed !== "연중 개방";
    return (
      '<article class="card" id="place-' + esc(p.slug) + '" data-slug="' + esc(p.slug) + '" data-district="' + esc(p.district) + '" data-cat="' + esc(p.cat) + '" data-moods="' + esc((p.moods || []).join(",")) + '">' +
        '<div class="card-media">' +
          '<img src="' + esc(p.photo) + '" alt="' + esc(p.ko) + ' 사진" loading="' + (i < 3 ? "eager" : "lazy") + '" decoding="async" width="800" height="500">' +
          '<div class="badge-row">' +
            '<span class="badge gold">' + esc(d.label) + "</span>" +
            '<span class="badge ' + c.cls + '">' + esc(c.label) + "</span>" +
            (p.tag ? '<span class="badge tag">' + esc(p.tag) + "</span>" : "") +
            (p.late ? '<span class="badge late">새벽 영업</span>' : "") +
          "</div>" +
          '<button class="fav-btn" type="button" data-fav="' + esc(p.slug) + '" aria-pressed="' + (isFav ? "true" : "false") + '" aria-label="' + esc(p.ko) + ' 찜하기">' + (isFav ? "♥" : "♡") + "</button>" +
          '<span class="badge open-badge">오픈 ' + esc(p.open_label) + "</span>" +
        "</div>" +
        '<div class="card-body">' +
          '<div class="card-head">' +
            '<div><h3 class="card-title">' + esc(p.ko) + '</h3><p class="card-sub">' + esc(p.sub) + "</p></div>" +
            '<div class="rating" aria-label="구글 평점 ' + esc(p.rating) + ' 리뷰 ' + esc(p.count) + '"><span class="r">★ ' + esc(p.rating) + '</span><span class="c">리뷰 ' + esc(Number(p.count).toLocaleString()) + "</span></div>" +
          "</div>" +
          '<p class="reason">' + esc(p.reason) + "</p>" +
          '<div class="mood-row">' + moodBadges(p) + "</div>" +
          '<div class="specs">' +
            '<div class="spec wide open-spec"><div><span class="k">오픈 · 영업시간</span><span class="v open-time">' + esc(p.open_label) + '</span> <span class="sched">' + esc(p.schedule) + "</span></div></div>" +
            '<div class="spec closed-spec"><span class="k">휴무일</span><span class="v"' + (closedHighlight ? ' data-closed="yes"' : "") + ">" + esc(p.closed) + "</span></div>" +
            '<div class="spec"><span class="k">가격대</span><span class="v">' + esc(p.price) + "</span></div>" +
            '<div class="spec" style="grid-column:1/-1"><span class="k">차지 · 팁</span><span class="v">' + esc(p.charge) + "</span></div>" +
          "</div>" +
          '<div class="yearend-line"><span>⚠</span><span>' + esc(p.yearend) + "</span></div>" +
          '<p class="addr">' + esc(p.address) + "</p>" +
          '<div class="card-actions">' +
            '<a class="btn btn-map" href="' + esc(p.map_url) + '" target="_blank" rel="noopener noreferrer">구글맵 열기 ↗</a>' +
            '<button class="btn btn-fav" type="button" data-fav="' + esc(p.slug) + '" aria-pressed="' + (isFav ? "true" : "false") + '">' + (isFav ? "♥ 찜함" : "♡ 찜하기") + "</button>" +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function renderCards() {
    var grid = $("#grid");
    grid.innerHTML = PLACES.map(cardHTML).join("");
    $all(".card", grid).forEach(function (card) {
      var img = $("img", card);
      img.addEventListener("error", function () { card.classList.add("img-broken"); });
    });
  }

  function norm(s) { return String(s || "").toLowerCase().replace(/\s+/g, " "); }

  function matches(p) {
    if (state.district !== "all" && p.district !== state.district) return false;
    if (state.cat !== "all" && p.cat !== state.cat) return false;
    if (state.mood !== "all" && (p.moods || []).indexOf(state.mood) === -1) return false;
    if (state.time !== "all") {
      if (state.time === "late") { if (!p.late) return false; }
      else if ((p.times || []).indexOf(state.time) === -1) return false;
    }
    if (state.favOnly && !favs[p.slug]) return false;
    if (state.q) {
      var hay = norm([p.ko, p.sub, p.tag, p.reason, p.keywords, p.schedule, p.price, p.charge,
        DISTRICTS[p.district].label, CATS[p.cat].label,
        (p.moods || []).map(function (m) { return MOODS[m]; }).join(" "),
        (p.times || []).map(function (t) { return TIMES[t]; }).join(" ")].join(" "));
      var terms = norm(state.q).split(" ").filter(Boolean);
      for (var i = 0; i < terms.length; i++) if (hay.indexOf(terms[i]) === -1) return false;
    }
    return true;
  }

  function apply() {
    var shown = 0;
    $all(".card").forEach(function (card) {
      var p = byId(card.getAttribute("data-slug"));
      var ok = p && matches(p);
      if (ok) { card.hidden = false; shown++; } else { card.hidden = true; }
    });
    var total = PLACES.length;
    var rc = $("#result-count");
    if (rc) rc.innerHTML = "<b>" + shown + "</b>곳 표시 중 · 전체 " + total + "곳";
    var empty = $("#empty");
    if (empty) empty.classList.toggle("show", shown === 0);
    var rb = $("#reset-btn");
    if (rb) rb.hidden = !(state.district !== "all" || state.cat !== "all" || state.mood !== "all" || state.time !== "all" || state.q || state.favOnly);
    $all(".chip[data-group]").forEach(function (ch) {
      var g = ch.getAttribute("data-group"), v = ch.getAttribute("data-value");
      ch.setAttribute("aria-pressed", state[g] === v ? "true" : "false");
    });
    var ft = $("#fav-toggle");
    if (ft) { ft.setAttribute("aria-pressed", state.favOnly ? "true" : "false"); ft.querySelector(".lbl").textContent = "찜만 보기 (" + favCount() + ")"; }
    var nf = $("#nav-fav-count"); if (nf) nf.textContent = favCount();
    var resetSearch = $(".search"); if (resetSearch) resetSearch.classList.toggle("has-val", !!state.q);
  }

  function setState(patch) { for (var k in patch) state[k] = patch[k]; apply(); }

  function resetAll() {
    state = { district: "all", cat: "all", mood: "all", time: "all", q: "", favOnly: false };
    var si = $("#search-input"); if (si) si.value = "";
    apply();
  }

  function updateFavUI(slug, on) {
    $all('[data-fav="' + slug + '"]').forEach(function (b) {
      if (b.classList.contains("fav-btn")) { b.setAttribute("aria-pressed", on ? "true" : "false"); b.textContent = on ? "♥" : "♡"; }
      else { b.setAttribute("aria-pressed", on ? "true" : "false"); b.textContent = on ? "♥ 찜함" : "♡ 찜하기"; }
    });
  }

  function toggleFav(slug) {
    favs[slug] = !favs[slug];
    if (!favs[slug]) delete favs[slug];
    saveFavs(); updateFavUI(slug, !!favs[slug]); apply();
    var p = byId(slug);
    toast(favs[slug] ? "♡ " + (p ? p.ko : slug) + " 찜 목록에 추가" : "찜 목록에서 뺐어요");
  }

  /* ---------- courses ---------- */
  function renderCourses() {
    var tabs = $("#course-tabs"), panels = $("#course-panels");
    tabs.innerHTML = courses.map(function (c, i) {
      return '<button class="course-tab" type="button" role="tab" id="tab-' + c.id + '" aria-controls="panel-' + c.id + '" aria-selected="' + (i === 0 ? "true" : "false") + '" data-course="' + c.id + '">' +
        '<span class="n">' + esc(c.n) + '</span><span class="t">' + esc(c.t) + '</span><span class="s">' + esc(c.s) + "</span></button>";
    }).join("");
    panels.innerHTML = courses.map(function (c, i) {
      var inner = "";
      if (c.steps) {
        var steps = c.steps.map(function (s) {
          var p = s.slug ? byId(s.slug) : null;
          var links = "";
          if (p) links = '<div class="links"><button class="mini-link" type="button" data-goto="' + esc(p.slug) + '">카드에서 보기</button><a class="mini-link" href="' + esc(p.map_url) + '" target="_blank" rel="noopener noreferrer">구글맵 ↗</a></div>';
          return '<li class="step"><span class="time">' + esc(s.time) + '</span><div class="body"><p class="place">' + esc(s.place) + (p ? "<small>" + esc(p.ko) + "</small>" : "") + '</p><p class="note">' + esc(s.note) + "</p>" + links + "</div></li>";
        }).join("");
        inner = '<ol class="steps">' + steps + "</ol>";
      } else if (c.compare) {
        inner = '<div class="cmp-grid">' + c.compare.map(function (row) {
          var p = byId(row.slug);
          if (!p) return "";
          var closedHi = p.closed && p.closed !== "연중무휴";
          return '<article class="cmp-card">' +
            '<div class="cmp-head"><h4>' + esc(p.ko) + '</h4><span class="rating"><span class="r">★ ' + esc(p.rating) + '</span><span class="c">리뷰 ' + esc(Number(p.count).toLocaleString()) + "</span></span></div>" +
            '<p class="cmp-sub">' + esc(p.sub) + "</p>" +
            '<dl class="cmp-specs">' +
              '<div><dt>오픈 · 영업시간</dt><dd class="open-time">' + esc(p.open_label) + ' <span class="sched">' + esc(p.schedule) + "</span></dd></div>" +
              '<div><dt>휴무일</dt><dd' + (closedHi ? ' data-closed="yes"' : "") + ">" + esc(p.closed) + "</dd></div>" +
              '<div><dt>가격대</dt><dd>' + esc(p.price) + "</dd></div>" +
              '<div><dt>차지 · 팁</dt><dd>' + esc(p.charge) + "</dd></div>" +
            "</dl>" +
            '<p class="cmp-feat">' + esc(row.feat) + "</p>" +
            '<div class="links"><button class="mini-link" type="button" data-goto="' + esc(p.slug) + '">카드에서 보기</button><a class="mini-link" href="' + esc(p.map_url) + '" target="_blank" rel="noopener noreferrer">구글맵 ↗</a></div>' +
          "</article>";
        }).join("") + "</div>";
      }
      return '<div class="course-panel" role="tabpanel" id="panel-' + c.id + '" aria-labelledby="tab-' + c.id + '"' + (i === 0 ? "" : " hidden") + ">" +
        '<h3 class="course-title">' + esc(c.title) + '</h3><p class="course-meta">' + esc(c.meta) + "</p>" + inner + '<p class="course-foot">' + esc(c.foot) + "</p></div>";
    }).join("");
    tabs.addEventListener("click", function (e) {
      var b = e.target.closest(".course-tab"); if (!b) return;
      var id = b.getAttribute("data-course");
      $all(".course-tab", tabs).forEach(function (t) { t.setAttribute("aria-selected", t === b ? "true" : "false"); });
      $all(".course-panel", panels).forEach(function (pn) { pn.hidden = pn.id !== "panel-" + id; });
    });
    tabs.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      var list = $all(".course-tab", tabs); var idx = list.indexOf(document.activeElement); if (idx < 0) return;
      var next = list[(idx + (e.key === "ArrowRight" ? 1 : list.length - 1)) % list.length];
      next.focus(); next.click();
    });
  }

  /* ---------- districts (area) ---------- */
  function renderDistricts() {
    var box = $("#district-grid");
    var order = ["yodoyabashi", "kitashinchi", "namba"];
    box.innerHTML = order.map(function (k, i) {
      var d = DISTRICTS[k];
      var count = PLACES.filter(function (p) { return p.district === k; }).length;
      var q = k === "yodoyabashi" ? "淀屋橋駅 大阪" : k === "kitashinchi" ? "北新地駅 大阪" : "道頓堀 大阪";
      var mapUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
      return '<article class="district">' +
        '<img src="' + esc(d.img) + '" alt="' + esc(d.label) + ' 분위기 사진" loading="lazy" decoding="async">' +
        '<span class="dno">AREA 0' + (i + 1) + " · " + count + '곳</span>' +
        "<h3>" + esc(d.label) + "</h3><p>" + esc(d.desc) + "</p>" +
        '<div class="dlinks"><button type="button" data-district-jump="' + k + '">이 권역만 보기</button>' +
        '<a href="' + mapUrl + '" target="_blank" rel="noopener noreferrer">권역 지도 열기 ↗</a></div></article>';
    }).join("");
  }

  function gotoCard(slug) {
    resetAll();
    var card = document.getElementById("place-" + slug);
    if (!card) return;
    card.scrollIntoView({ behavior: "smooth", block: "start" });
    card.classList.remove("flash"); void card.offsetWidth; card.classList.add("flash");
    setTimeout(function () { card.classList.remove("flash"); }, 2000);
  }

  /* ---------- init ---------- */
  function init() {
    renderCards();
    renderCourses();
    renderDistricts();

    document.addEventListener("click", function (e) {
      var chip = e.target.closest(".chip[data-group]");
      if (chip) {
        var g = chip.getAttribute("data-group"), v = chip.getAttribute("data-value");
        if (g === "district") setState({ district: v });
        else if (g === "cat") setState({ cat: v });
        else if (g === "mood") setState({ mood: v });
        else setState({ time: v });
        return;
      }
      var fav = e.target.closest("[data-fav]");
      if (fav) { toggleFav(fav.getAttribute("data-fav")); return; }
      var go = e.target.closest("[data-goto]");
      if (go) { gotoCard(go.getAttribute("data-goto")); return; }
      var jump = e.target.closest("[data-district-jump]");
      if (jump) {
        setState({ district: jump.getAttribute("data-district-jump"), cat: "all", mood: "all", time: "all", favOnly: false, q: "" });
        var si = $("#search-input"); if (si) si.value = "";
        $("#places").scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      if (e.target.closest("#reset-btn") || e.target.closest("#empty-reset")) { resetAll(); return; }
      if (e.target.closest("#fav-toggle")) { setState({ favOnly: !state.favOnly }); return; }
      if (e.target.closest("#nav-fav")) {
        e.preventDefault();
        setState({ favOnly: !state.favOnly });
        $("#places").scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      if (e.target.closest(".search-clear")) {
        var inp = $("#search-input"); inp.value = ""; setState({ q: "" }); inp.focus(); return;
      }
    });

    var si = $("#search-input");
    var deb = null;
    si.addEventListener("input", function () {
      clearTimeout(deb);
      deb = setTimeout(function () { setState({ q: si.value.trim() }); }, 90);
    });

    apply();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
