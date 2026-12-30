/* ==========================================================================
   SAGE LAB — 로컬 체험단 (/local-seeding/) 인터랙션
   - 세계지도(d3-geo + world-atlas TopoJSON 로컬 내장) · 국가 핀 · 국가별 대표 체험단 카드
   - 카드 클릭 > 상세 모달 > "이 크리에이터 포함 문의하기" > 브랜드 의뢰서 자동 채움
   - 두 폼(#lsBrandForm · #lsMemberForm)은 공용 Apps Script(homepage-intake, site: sagelab)로 실제 전송
   ※ 아래 국가·인원·프로필은 전부 "화면 구성용 예시 데이터"입니다.
   ========================================================================== */
(function () {
  "use strict";

  var SVG_NS = "http://www.w3.org/2000/svg";

  /* ---------- 화면 구성용 예시 데이터 ---------- */
  var COUNTRIES = [
    {
      code: "US", iso: "840", name: "미국", anchor: [-98.5, 39.5], count: 48, pinPos: "up",
      creators: [
        { id: "us-1", name: "S*phie L.", city: "로스앤젤레스", lang: "영어", field: "스킨케어·더마",
          channels: [{ platform: "Instagram", followers: "18.2K" }, { platform: "TikTok", followers: "12.4K" }],
          formats: ["릴스", "사진 리뷰", "간단 설문"], reply: "평균 2~3일" },
        { id: "us-2", name: "M*na K.", city: "뉴욕", lang: "영어", field: "메이크업·색조",
          channels: [{ platform: "TikTok", followers: "24.6K" }, { platform: "Instagram", followers: "9.1K" }],
          formats: ["릴스", "숏폼", "사진 리뷰"], reply: "평균 2~4일" },
        { id: "us-3", name: "J*mes P.", city: "어바인", lang: "영어", field: "뷰티 디바이스·스킨케어",
          channels: [{ platform: "YouTube", followers: "8.7K" }, { platform: "Instagram", followers: "5.4K" }],
          formats: ["사진 리뷰", "간단 설문"], reply: "평균 3~5일" }
      ]
    },
    {
      code: "JP", iso: "392", name: "일본", anchor: [138.5, 36.5], count: 36, pinPos: "right",
      creators: [
        { id: "jp-1", name: "Y*ki T.", city: "도쿄", lang: "일본어", field: "스킨케어·선케어",
          channels: [{ platform: "Instagram", followers: "15.8K" }, { platform: "YouTube", followers: "6.2K" }],
          formats: ["사진 리뷰", "릴스", "간단 설문"], reply: "평균 2~3일" },
        { id: "jp-2", name: "H*na M.", city: "오사카", lang: "일본어", field: "메이크업·색조",
          channels: [{ platform: "TikTok", followers: "21.3K" }, { platform: "Instagram", followers: "7.6K" }],
          formats: ["릴스", "숏폼"], reply: "평균 2~4일" },
        { id: "jp-3", name: "R*ko S.", city: "후쿠오카", lang: "일본어", field: "스킨케어·클린뷰티",
          channels: [{ platform: "Instagram", followers: "9.4K" }],
          formats: ["사진 리뷰", "간단 설문"], reply: "평균 3~5일" }
      ]
    },
    {
      code: "VN", iso: "704", name: "베트남", anchor: [106.0, 16.5], count: 29, pinPos: "right",
      creators: [
        { id: "vn-1", name: "L*nh N.", city: "호찌민", lang: "베트남어", field: "스킨케어·선케어",
          channels: [{ platform: "TikTok", followers: "31.5K" }, { platform: "Instagram", followers: "7.8K" }],
          formats: ["릴스", "숏폼"], reply: "평균 1~3일" },
        { id: "vn-2", name: "M*nh T.", city: "하노이", lang: "베트남어", field: "메이크업·색조",
          channels: [{ platform: "Instagram", followers: "11.2K" }, { platform: "TikTok", followers: "6.4K" }],
          formats: ["사진 리뷰", "릴스"], reply: "평균 2~3일" },
        { id: "vn-3", name: "H*ng V.", city: "다낭", lang: "베트남어", field: "스킨케어",
          channels: [{ platform: "YouTube", followers: "5.6K" }],
          formats: ["사진 리뷰", "간단 설문"], reply: "평균 3~4일" }
      ]
    },
    {
      code: "TH", iso: "764", name: "태국", anchor: [101.0, 15.5], count: 27, pinPos: "left",
      creators: [
        { id: "th-1", name: "P*am S.", city: "방콕", lang: "태국어", field: "메이크업·색조",
          channels: [{ platform: "TikTok", followers: "26.4K" }, { platform: "Instagram", followers: "8.9K" }],
          formats: ["릴스", "숏폼"], reply: "평균 2~3일" },
        { id: "th-2", name: "N*na W.", city: "치앙마이", lang: "태국어", field: "스킨케어·더마",
          channels: [{ platform: "Instagram", followers: "13.1K" }, { platform: "TikTok", followers: "5.7K" }],
          formats: ["사진 리뷰", "릴스"], reply: "평균 2~4일" },
        { id: "th-3", name: "K*it C.", city: "푸껫", lang: "태국어", field: "선케어",
          channels: [{ platform: "YouTube", followers: "4.9K" }],
          formats: ["사진 리뷰", "간단 설문"], reply: "평균 3~5일" }
      ]
    },
    {
      code: "ID", iso: "360", name: "인도네시아", anchor: [117.0, -2.0], count: 24, pinPos: "down",
      creators: [
        { id: "id-1", name: "P*tri A.", city: "자카르타", lang: "인도네시아어", field: "스킨케어·클린뷰티",
          channels: [{ platform: "Instagram", followers: "22.8K" }, { platform: "TikTok", followers: "14.5K" }],
          formats: ["릴스", "사진 리뷰"], reply: "평균 2~3일" },
        { id: "id-2", name: "D*wi R.", city: "수라바야", lang: "인도네시아어", field: "메이크업·색조",
          channels: [{ platform: "TikTok", followers: "17.6K" }],
          formats: ["숏폼", "릴스"], reply: "평균 2~4일" },
        { id: "id-3", name: "A*dit S.", city: "덴파사르", lang: "인도네시아어", field: "스킨케어",
          channels: [{ platform: "YouTube", followers: "6.8K" }, { platform: "Instagram", followers: "4.2K" }],
          formats: ["사진 리뷰", "간단 설문"], reply: "평균 3~5일" }
      ]
    },
    {
      code: "SG", iso: "", name: "싱가포르", anchor: [103.8, 1.35], count: 12, pinPos: "left",
      creators: [
        { id: "sg-1", name: "S*hreya R.", city: "싱가포르", lang: "영어", field: "스킨케어·더마",
          channels: [{ platform: "Instagram", followers: "9.8K" }],
          formats: ["사진 리뷰", "릴스"], reply: "평균 2~3일" },
        { id: "sg-2", name: "W*ei L.", city: "싱가포르", lang: "영어·중국어", field: "메이크업·색조",
          channels: [{ platform: "TikTok", followers: "12.2K" }, { platform: "Instagram", followers: "4.6K" }],
          formats: ["릴스", "숏폼"], reply: "평균 2~3일" },
        { id: "sg-3", name: "A*isha M.", city: "싱가포르", lang: "영어", field: "클린뷰티",
          channels: [{ platform: "YouTube", followers: "4.1K" }],
          formats: ["사진 리뷰", "간단 설문"], reply: "평균 3~4일" }
      ]
    },
    {
      code: "GB", iso: "826", name: "영국", anchor: [-1.5, 53.5], count: 18, pinPos: "up",
      creators: [
        { id: "gb-1", name: "E*mma H.", city: "런던", lang: "영어", field: "스킨케어·더마",
          channels: [{ platform: "Instagram", followers: "14.7K" }, { platform: "TikTok", followers: "6.8K" }],
          formats: ["사진 리뷰", "릴스", "간단 설문"], reply: "평균 2~3일" },
        { id: "gb-2", name: "C*lam D.", city: "맨체스터", lang: "영어", field: "메이크업·색조",
          channels: [{ platform: "TikTok", followers: "10.5K" }],
          formats: ["숏폼", "릴스"], reply: "평균 3~4일" },
        { id: "gb-3", name: "G*ce W.", city: "에든버러", lang: "영어", field: "스킨케어·클린뷰티",
          channels: [{ platform: "YouTube", followers: "3.8K" }],
          formats: ["사진 리뷰", "간단 설문"], reply: "평균 3~5일" }
      ]
    },
    {
      code: "FR", iso: "250", name: "프랑스", anchor: [2.5, 46.5], count: 15, pinPos: "down",
      creators: [
        { id: "fr-1", name: "C*mille D.", city: "파리", lang: "프랑스어", field: "스킨케어·뷰티",
          channels: [{ platform: "Instagram", followers: "16.3K" }, { platform: "TikTok", followers: "7.2K" }],
          formats: ["사진 리뷰", "릴스"], reply: "평균 2~4일" },
        { id: "fr-2", name: "L*éa M.", city: "리옹", lang: "프랑스어", field: "메이크업·색조",
          channels: [{ platform: "TikTok", followers: "8.9K" }],
          formats: ["릴스", "숏폼"], reply: "평균 2~4일" },
        { id: "fr-3", name: "M*thilde R.", city: "마르세유", lang: "프랑스어", field: "클린뷰티",
          channels: [{ platform: "YouTube", followers: "3.4K" }, { platform: "Instagram", followers: "5.1K" }],
          formats: ["사진 리뷰", "간단 설문"], reply: "평균 3~5일" }
      ]
    }
  ];

  var state = { selected: "US", narrow: false, paths: {}, pins: {} };
  var currentCreator = null;
  var currentCountry = null;
  var lastFocus = null;

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"]/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch];
    });
  }

  function countryByCode(code) {
    for (var i = 0; i < COUNTRIES.length; i++) {
      if (COUNTRIES[i].code === code) return COUNTRIES[i];
    }
    return null;
  }

  function findCreator(id) {
    for (var i = 0; i < COUNTRIES.length; i++) {
      var cs = COUNTRIES[i].creators;
      for (var j = 0; j < cs.length; j++) {
        if (cs[j].id === id) return { country: COUNTRIES[i], creator: cs[j] };
      }
    }
    return null;
  }

  /* ---------- 토스트 ---------- */
  var toastTimer = null;
  function showToast(message) {
    var t = document.getElementById("lsToast");
    if (!t) return;
    t.textContent = message;
    t.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("is-on"); }, 3600);
  }

  function flashField(el) {
    if (!el) return;
    el.classList.remove("ls-field-flash");
    void el.offsetWidth;
    el.classList.add("ls-field-flash");
    setTimeout(function () { el.classList.remove("ls-field-flash"); }, 2600);
  }

  /* ---------- 국가 선택 칩 ---------- */
  function renderChips() {
    var wrap = document.getElementById("lsChips");
    if (!wrap) return;
    wrap.innerHTML = COUNTRIES.map(function (c) {
      var on = c.code === state.selected;
      return '<li><button type="button" class="ls-chip' + (on ? " is-active" : "") + '" data-country="' + c.code + '" aria-pressed="' + (on ? "true" : "false") + '">' + esc(c.name) + ' <span>' + c.count + '</span></button></li>';
    }).join("");
  }

  /* ---------- 세계지도 ---------- */
  function renderMap() {
    var stage = document.querySelector("[data-map-stage]");
    if (!stage) return;
    var topo = window.LS_WORLD_TOPO;
    if (!topo || !window.d3 || !window.topojson) {
      var loading = stage.querySelector("[data-map-loading]");
      if (loading) loading.textContent = "지도를 표시할 수 없습니다. 페이지를 새로고침해 주세요.";
      return;
    }

    var width = Math.max(280, Math.round(stage.clientWidth));
    var narrow = width < 640;
    var height = narrow
      ? Math.round(Math.max(200, Math.min(300, width * 0.6)))
      : Math.round(Math.min(540, Math.max(360, width * 0.46)));
    state.narrow = narrow;
    state.paths = {};
    state.pins = {};

    Array.prototype.slice.call(stage.querySelectorAll("svg.ls-map-svg, .ls-pin")).forEach(function (el) {
      el.parentNode.removeChild(el);
    });

    var fc = window.topojson.feature(topo, topo.objects.countries);
    var feats = fc.features.filter(function (f) { return String(f.id) !== "010"; });
    var fcol = { type: "FeatureCollection", features: feats };
    var projection = window.d3.geoNaturalEarth1().fitExtent([[6, 4], [width - 6, height - 4]], fcol);
    var path = window.d3.geoPath(projection);

    var svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("class", "ls-map-svg");
    svg.setAttribute("viewBox", "0 0 " + width + " " + height);
    svg.setAttribute("width", width);
    svg.setAttribute("height", height);
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "국가별 로컬 체험단 현황 세계지도 — 미국, 일본, 베트남, 태국, 인도네시아, 싱가포르, 영국, 프랑스");

    var grat = document.createElementNS(SVG_NS, "path");
    grat.setAttribute("class", "ls-grat");
    grat.setAttribute("d", path(window.d3.geoGraticule10()) || "");
    svg.appendChild(grat);

    var isoToCode = {};
    COUNTRIES.forEach(function (c) { if (c.iso) isoToCode[c.iso] = c.code; });

    feats.forEach(function (f) {
      var p = document.createElementNS(SVG_NS, "path");
      p.setAttribute("d", path(f) || "");
      p.setAttribute("class", "ls-country");
      var code = isoToCode[String(f.id)];
      if (code) {
        p.classList.add("is-target");
        if (code === state.selected) p.classList.add("is-selected");
        p.setAttribute("data-country", code);
        p.addEventListener("click", function () { selectCountry(code); });
        state.paths[code] = p;
      }
      svg.appendChild(p);
    });

    stage.appendChild(svg);

    COUNTRIES.forEach(function (c) {
      var xy = projection(c.anchor);
      if (!xy) return;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ls-pin ls-pin--" + c.pinPos + (narrow ? " is-narrow" : "") + (c.code === state.selected ? " is-selected" : "");
      btn.setAttribute("data-country", c.code);
      btn.setAttribute("aria-pressed", c.code === state.selected ? "true" : "false");
      btn.setAttribute("aria-label", c.name + " — 예시 " + c.count + "명, 대표 체험단 보기");
      btn.style.left = (xy[0] / width * 100).toFixed(3) + "%";
      btn.style.top = (xy[1] / height * 100).toFixed(3) + "%";
      btn.innerHTML =
        '<span class="ls-pin__dot" aria-hidden="true"></span>' +
        '<span class="ls-pin__label">' +
          '<span class="ls-pin__name">' + esc(c.name) + '</span>' +
          '<span class="ls-pin__count">' + (narrow ? String(c.count) : "예시 " + c.count + "명") + '</span>' +
        '</span>';
      btn.addEventListener("click", function () { selectCountry(c.code); });
      stage.appendChild(btn);
      state.pins[c.code] = btn;
    });

    stage.classList.add("is-ready");
  }

  /* ---------- 선택 국가별 대표 체험단 카드 ---------- */
  function renderCreators(country) {
    var list = document.querySelector("[data-creator-list]");
    if (!list) return;
    list.innerHTML = country.creators.map(function (cr) {
      var chans = cr.channels.map(function (ch) {
        return '<span class="ls-chan"><em>' + esc(ch.platform) + '</em> <b>' + esc(ch.followers) + '</b></span>';
      }).join("");
      return '<article class="ls-creator">' +
        '<button type="button" class="ls-creator__btn" data-creator-id="' + esc(cr.id) + '" data-country="' + esc(country.code) + '" aria-haspopup="dialog">' +
          '<span class="ls-creator__top">' +
            '<span class="ls-creator__avatar" aria-hidden="true">' + esc(cr.name.charAt(0)) + '</span>' +
            '<span>' +
              '<span class="ls-creator__name">' + esc(cr.name) + '</span>' +
              '<span class="ls-creator__city">' + esc(cr.city) + ' · ' + esc(cr.lang) + '</span>' +
            '</span>' +
          '</span>' +
          '<span class="ls-creator__field">' + esc(cr.field) + '</span>' +
          '<span class="ls-creator__chans">' + chans + '</span>' +
          '<span class="ls-creator__more">상세 보기</span>' +
        '</button>' +
      '</article>';
    }).join("");
  }

  function selectCountry(code) {
    var c = countryByCode(code);
    if (!c) return;
    state.selected = code;

    Object.keys(state.paths).forEach(function (k) {
      state.paths[k].classList.toggle("is-selected", k === code);
    });
    Object.keys(state.pins).forEach(function (k) {
      var p = state.pins[k];
      p.classList.toggle("is-selected", k === code);
      p.setAttribute("aria-pressed", k === code ? "true" : "false");
    });

    Array.prototype.forEach.call(document.querySelectorAll("#lsChips .ls-chip"), function (chip) {
      var on = chip.getAttribute("data-country") === code;
      chip.classList.toggle("is-active", on);
      chip.setAttribute("aria-pressed", on ? "true" : "false");
    });

    var nameEl = document.querySelector("[data-sel-country]");
    var countEl = document.querySelector("[data-sel-count]");
    if (nameEl) nameEl.textContent = c.name;
    if (countEl) countEl.textContent = String(c.count);

    renderCreators(c);
  }

  /* ---------- 상세 모달 ---------- */
  function openModal(creatorId, trigger) {
    var found = findCreator(creatorId);
    if (!found) return;
    var modal = document.getElementById("lsCreatorModal");
    if (!modal) return;

    currentCreator = found.creator;
    currentCountry = found.country;
    lastFocus = trigger || document.activeElement;

    modal.querySelector("#lsModalName").textContent = currentCreator.name;
    modal.querySelector("[data-modal-city]").textContent =
      currentCountry.name + " · " + currentCreator.city + " · 활동 언어 " + currentCreator.lang;
    modal.querySelector("[data-modal-field]").textContent = currentCreator.field;
    modal.querySelector("[data-modal-reply]").textContent = currentCreator.reply;
    modal.querySelector("[data-modal-chans]").innerHTML = currentCreator.channels.map(function (ch) {
      return '<li class="ls-chan"><em>' + esc(ch.platform) + '</em> <b>' + esc(ch.followers) + '</b></li>';
    }).join("");
    modal.querySelector("[data-modal-formats]").innerHTML = currentCreator.formats.map(function (f) {
      return '<li class="ls-tag">' + esc(f) + '</li>';
    }).join("");

    modal.hidden = false;
    document.body.classList.add("ls-modal-open");

    var focusTarget = modal.querySelector("[data-modal-inquire]") || modal.querySelector(".ls-modal__close");
    if (focusTarget) focusTarget.focus();
  }

  function closeModal() {
    var modal = document.getElementById("lsCreatorModal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("ls-modal-open");
    currentCreator = null;
    currentCountry = null;
    if (lastFocus && typeof lastFocus.focus === "function") {
      lastFocus.focus();
    }
    lastFocus = null;
  }

  function inquireFromModal() {
    if (!currentCreator || !currentCountry) return;
    var c = currentCountry;
    var cr = currentCreator;

    var countryField = document.getElementById("f-ls-country");
    var messageField = document.getElementById("f-ls-message");
    if (countryField) {
      countryField.value = c.name + " · 대표 체험단 포함 (" + cr.name + " · " + cr.city + ")";
      flashField(countryField);
    }
    if (messageField) {
      messageField.value = "대표 체험단 " + cr.name + "(" + cr.city + ") 포함 문의드립니다.\n제품·목표: ";
      flashField(messageField);
    }

    closeModal();

    var section = document.getElementById("brand-form");
    if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });

    setTimeout(function () {
      var brand = document.getElementById("f-ls-brand");
      if (brand) brand.focus({ preventScroll: true });
      showToast("브랜드 의뢰서에 선택한 대표 체험단 정보를 채웠습니다.");
    }, 420);
  }

  /* ---------- 접수 폼 전송 (공용 Apps Script homepage-intake · site: sagelab) ---------- */
  var FORM_NAMES = {
    brand: "세이지랩-로컬체험단-브랜드의뢰",
    member: "세이지랩-로컬체험단-참여신청"
  };
  var MSG = {
    noIntake: "전송 모듈을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.",
    fallback: "요청을 전송했지만 서버 확인 응답을 받지 못했습니다. 접수 여부는 info@sagelab.kr로 확인해 주세요.",
    failed: "전송에 실패했습니다. 잠시 후 다시 시도하시거나 info@sagelab.kr로 문의해 주세요.",
    brandOk: "브랜드 의뢰가 접수되었습니다.",
    memberOk: "체험단 신청이 접수되었습니다."
  };

  function todayStamp() {
    var d = new Date();
    function pad(n) { return (n < 10 ? "0" : "") + n; }
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }

  function setupIntakeForms() {
    var configs = [
      { kind: "brand", formId: "lsBrandForm", successId: "lsBrandSuccess", waitId: "lsBrandWait" },
      { kind: "member", formId: "lsMemberForm", successId: "lsMemberSuccess", waitId: "lsMemberWait" }
    ];

    configs.forEach(function (cfg) {
      var form = document.getElementById(cfg.formId);
      if (!form) return;
      var card = form.parentNode;
      var success = document.getElementById(cfg.successId);
      var waitEl = document.getElementById(cfg.waitId);
      var emailEl = card ? card.querySelector('[data-ls-email="' + cfg.kind + '"]') : null;
      var statusEl = form.querySelector(".form-status");
      var submitBtn = form.querySelector('button[type="submit"]');
      var resetBtn = card ? card.querySelector('[data-ls-reset="' + cfg.kind + '"]') : null;
      var consentBox = form.querySelector('input[type="checkbox"][name="agree"]');
      var consentLog = form.querySelector('input[name="privacy_consent"]');
      var submitting = false;

      form.addEventListener("submit", function (e) {
        e.preventDefault();
        if (submitting) return;

        if (statusEl) {
          statusEl.textContent = "";
          statusEl.classList.remove("is-error");
        }
        if (!form.checkValidity()) {
          form.reportValidity();
          return;
        }
        if (!window.Intake) {
          if (statusEl) {
            statusEl.textContent = MSG.noIntake;
            statusEl.classList.add("is-error");
          }
          return;
        }
        if (consentLog) {
          consentLog.value = (consentBox && consentBox.checked) ? "예(" + todayStamp() + ")" : "";
        }

        submitting = true;
        var idleText = submitBtn ? submitBtn.textContent : "";
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = "접수 중입니다…";
        }

        window.Intake.sendForm("sagelab", FORM_NAMES[cfg.kind], form).then(function (res) {
          submitting = false;
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = idleText;
          }

          if (res && res.ok && !res.fallback) {
            var emailInput = form.querySelector('input[type="email"]');
            var email = emailInput ? emailInput.value.trim() : "";
            if (waitEl) {
              if (res.wait) {
                waitEl.textContent = res.wait;
                waitEl.hidden = false;
              } else {
                waitEl.textContent = "";
                waitEl.hidden = true;
              }
            }
            if (emailEl) emailEl.textContent = email;
            form.hidden = true;
            if (success) {
              success.hidden = false;
              success.scrollIntoView({ behavior: "smooth", block: "center" });
            }
            showToast(cfg.kind === "brand" ? MSG.brandOk : MSG.memberOk);
            return;
          }

          if (statusEl) {
            statusEl.textContent = (res && res.fallback) ? MSG.fallback : MSG.failed;
            statusEl.classList.add("is-error");
          }
        });
      });

      if (resetBtn) {
        resetBtn.addEventListener("click", function () {
          if (success) success.hidden = true;
          form.hidden = false;
          form.reset();
          if (consentLog) consentLog.value = "";
          if (window.SageLabRef && typeof window.SageLabRef.apply === "function") {
            window.SageLabRef.apply(document);
          }
          if (statusEl) {
            statusEl.textContent = "";
            statusEl.classList.remove("is-error");
          }
          if (waitEl) waitEl.hidden = true;
          if (emailEl) emailEl.textContent = "";
          var section = document.getElementById(cfg.kind === "brand" ? "brand-form" : "member-form");
          if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
    });
  }

  /* ---------- 이벤트 연결 ---------- */
  function bindEvents() {
    var chips = document.getElementById("lsChips");
    if (chips) {
      chips.addEventListener("click", function (e) {
        var btn = e.target.closest ? e.target.closest("[data-country]") : null;
        if (btn) selectCountry(btn.getAttribute("data-country"));
      });
    }

    var list = document.querySelector("[data-creator-list]");
    if (list) {
      list.addEventListener("click", function (e) {
        var btn = e.target.closest ? e.target.closest("[data-creator-id]") : null;
        if (btn) openModal(btn.getAttribute("data-creator-id"), btn);
      });
    }

    var modal = document.getElementById("lsCreatorModal");
    if (modal) {
      modal.addEventListener("click", function (e) {
        if (e.target.closest && e.target.closest("[data-modal-close]")) {
          closeModal();
        }
      });
      var inquireBtn = modal.querySelector("[data-modal-inquire]");
      if (inquireBtn) inquireBtn.addEventListener("click", inquireFromModal);

      document.addEventListener("keydown", function (e) {
        if (modal.hidden) return;
        if (e.key === "Escape") {
          closeModal();
          return;
        }
        if (e.key === "Tab") {
          var focusables = Array.prototype.slice.call(
            modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
          ).filter(function (el) { return el.offsetParent !== null; });
          if (!focusables.length) return;
          var first = focusables[0];
          var last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      });
    }

    /* 접수 폼 전송 연결 */
    setupIntakeForms();

    /* 모바일 메뉴 토글 */
    var navToggle = document.getElementById("navToggle");
    if (navToggle) {
      navToggle.addEventListener("click", function () {
        var open = document.body.classList.toggle("nav-open");
        navToggle.setAttribute("aria-expanded", open ? "true" : "false");
        navToggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
      });
      var nav = document.getElementById("primaryNav");
      if (nav) {
        nav.addEventListener("click", function (e) {
          if (e.target && e.target.tagName === "A" && document.body.classList.contains("nav-open")) {
            document.body.classList.remove("nav-open");
            navToggle.setAttribute("aria-expanded", "false");
          }
        });
      }
    }

    /* 헤더 스크롤 그림자 */
    var header = document.getElementById("siteHeader");
    function onScroll() {
      if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    /* 리사이즈 시 지도 다시 그리기 */
    var resizeTimer = null;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        renderMap();
        selectCountry(state.selected);
      }, 160);
    });
  }

  /* ---------- 시작 ---------- */
  function init() {
    renderChips();
    renderMap();
    selectCountry(state.selected);
    bindEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
