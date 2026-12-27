/* SAGE LAB — 레퍼럴 파트너 신청 (/partner/)
   ------------------------------------------------------------------
   1) #partnerForm 을 공용 Intake(Apps Script homepage-intake, site: sagelab)로 전송
   2) 응답의 접수번호(SL-2026-XXXX)를 기반으로 전용 파트너 코드 SL-<숫자> 발급
   3) 복붙용 전용 링크 2종 생성
        · 브랜드·제조사 소개용  https://sagelab.kr/?ref=<CODE>#brand-form
        · 해외 바이어·판매처 소개용 https://sagelab.kr/?ref=<CODE>#buyer-form
   4) 이 브라우저에 발급 기록(localStorage sl_partner_v1)을 저장해 재방문 시 다시 표시
   5) KO(기본) / EN(?lang=en) 전환
   6) 간편 로그인(Google·Kakao)은 partner-auth.js 의 window.SageLabPartnerAuth 레이어로 분리
      — OAuth 가 켜지면(ptAuth 영역) 로그인 결과의 이메일·이름을 폼에 자동으로 채운다.
*/
(function () {
  "use strict";

  var LANG_KEY = "sl_kb_lang";
  var PARTNER_KEY = "sl_partner_v1";
  var FORM_NAME = "세이지랩 레퍼럴 파트너 신청";
  var SITE_ORIGIN = "https://sagelab.kr";

  var root = document.documentElement;
  var lang = "ko";

  var MSG = {
    ko: {
      copied: "링크를 복사했습니다.",
      copyFail: "복사에 실패했습니다. 링크를 길게 눌러 직접 복사해 주세요.",
      noIntake: "전송 모듈을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.",
      fallback: "요청은 전송되었지만 확인 응답을 받지 못했습니다. 접수 여부는 info@sagelab.kr로 확인해 주세요.",
      failed: "전송에 실패했습니다. 잠시 후 다시 시도하시거나 info@sagelab.kr로 문의해 주세요."
    },
    en: {
      copied: "Link copied.",
      copyFail: "Copy failed. Please select the link and copy it manually.",
      noIntake: "The form module could not be loaded. Please try again in a moment.",
      fallback: "Your request was sent, but the server confirmation could not be read. Please check receipt with info@sagelab.kr.",
      failed: "Sending failed. Please try again in a moment, or contact info@sagelab.kr."
    }
  };

  /* ---------- language (KO default · EN via ?lang=en or saved preference) ---------- */
  function readLangFromUrl() {
    try {
      var q = new URLSearchParams(window.location.search).get("lang");
      if (q === "en" || q === "ko") return q;
    } catch (e) {}
    return null;
  }

  function initialLang() {
    var fromUrl = readLangFromUrl();
    if (fromUrl) return fromUrl;
    try {
      var saved = window.localStorage.getItem(LANG_KEY);
      if (saved === "en" || saved === "ko") return saved;
    } catch (e) {}
    return "ko";
  }

  function applyLang(next, persist) {
    lang = next === "en" ? "en" : "ko";
    root.lang = lang;
    root.setAttribute("data-lang", lang);

    var nodes = document.querySelectorAll("[data-ko]");
    Array.prototype.forEach.call(nodes, function (el) {
      if (el.tagName === "META") return;
      var val = el.getAttribute("data-" + lang);
      if (val != null) el.textContent = val;
    });
    Array.prototype.forEach.call(document.querySelectorAll("meta[data-meta-ko]"), function (el) {
      var val = el.getAttribute("data-meta-" + lang);
      if (val != null) el.setAttribute("content", val);
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-ph-ko]"), function (el) {
      var val = el.getAttribute("data-ph-" + lang);
      if (val != null) el.setAttribute("placeholder", val);
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-aria-ko]"), function (el) {
      var val = el.getAttribute("data-aria-" + lang);
      if (val != null) el.setAttribute("aria-label", val);
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-label-ko]"), function (el) {
      var val = el.getAttribute("data-label-" + lang);
      if (val != null) el.setAttribute("data-label", val);
    });

    Array.prototype.forEach.call(document.querySelectorAll("[data-pt-lang]"), function (btn) {
      var active = btn.getAttribute("data-pt-lang") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    var submitBtn = document.getElementById("ptSubmit");
    if (submitBtn && !submitBtn.disabled) {
      submitBtn.textContent = submitBtn.getAttribute("data-" + lang) || submitBtn.textContent;
    }
    var copyStatus = document.getElementById("ptCopyStatus");
    if (copyStatus) copyStatus.textContent = "";

    var navToggle = document.getElementById("navToggle");
    if (navToggle) {
      var open = document.body.classList.contains("nav-open");
      navToggle.setAttribute("aria-label",
        lang === "en" ? (open ? "Close menu" : "Open menu") : (open ? "메뉴 닫기" : "메뉴 열기"));
    }

    if (persist) {
      try { window.localStorage.setItem(LANG_KEY, lang); } catch (e) {}
      try {
        var url = new URL(window.location.href);
        if (lang === "en") url.searchParams.set("lang", "en");
        else url.searchParams.delete("lang");
        window.history.replaceState(null, "", url.toString());
      } catch (e) {}
    }
  }

  /* ---------- partner code & links ---------- */
  /* 접수번호(SL-2026-0042) → 전용 코드 SL-20260042 (접수번호의 숫자 부분을 그대로 사용) */
  function deriveCode(wait, id) {
    var digits = String(wait || "").replace(/[^0-9]/g, "");
    if (!digits && id) digits = String(id).replace(/[^0-9]/g, "");
    if (!digits) digits = String(Date.now()).slice(-8);
    digits = digits.slice(-12);
    if (digits.length < 4) digits = ("0000" + digits).slice(-4);
    return "SL-" + digits;
  }

  function linksFor(code) {
    var build = (window.SageLabRef && typeof window.SageLabRef.buildLink === "function")
      ? window.SageLabRef.buildLink
      : function (c, target) {
          return SITE_ORIGIN + "/?ref=" + encodeURIComponent(c) + (target === "brand" ? "#brand-form" : "#buyer-form");
        };
    return { brand: build(code, "brand"), buyer: build(code, "buyer") };
  }

  function saveRecord(rec) {
    try { window.localStorage.setItem(PARTNER_KEY, JSON.stringify(rec)); } catch (e) {}
  }

  function loadRecord() {
    try {
      var raw = window.localStorage.getItem(PARTNER_KEY);
      if (!raw) return null;
      var obj = JSON.parse(raw);
      if (obj && typeof obj.code === "string" && /^SL-[A-Za-z0-9_-]+$/.test(obj.code)) return obj;
    } catch (e) {}
    return null;
  }

  function clearRecord() {
    try { window.localStorage.removeItem(PARTNER_KEY); } catch (e) {}
  }

  /* ---------- UI helpers ---------- */
  function showResult(rec, scroll) {
    var form = document.getElementById("partnerForm");
    var success = document.getElementById("ptSuccess");
    if (!success) return;
    var codeEl = document.getElementById("ptCode");
    var waitEl = document.getElementById("ptWait");
    var brandInput = document.getElementById("ptLinkBrand");
    var buyerInput = document.getElementById("ptLinkBuyer");
    var copyStatus = document.getElementById("ptCopyStatus");
    if (codeEl) codeEl.textContent = rec.code;
    if (waitEl) waitEl.textContent = rec.wait || "";
    var links = linksFor(rec.code);
    if (brandInput) brandInput.value = links.brand;
    if (buyerInput) buyerInput.value = links.buyer;
    if (copyStatus) copyStatus.textContent = "";
    if (form) form.hidden = true;
    success.hidden = false;
    if (scroll) {
      try { success.scrollIntoView({ behavior: "smooth", block: "center" }); } catch (e) {}
    }
  }

  function showForm() {
    var form = document.getElementById("partnerForm");
    var success = document.getElementById("ptSuccess");
    if (success) success.hidden = true;
    if (form) form.hidden = false;
    var status = form ? form.querySelector(".form-status") : null;
    if (status) {
      status.textContent = "";
      status.classList.remove("is-error");
    }
    if (form) {
      try { form.scrollIntoView({ behavior: "smooth", block: "start" }); } catch (e) {}
      var first = document.getElementById("f-pt-name");
      if (first) {
        try { first.focus({ preventScroll: true }); } catch (e) {}
      }
    }
  }

  function legacyCopy(text) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-1000px";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      return ok;
    } catch (e) {
      return false;
    }
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(
        function () { return true; },
        function () { return legacyCopy(text); }
      );
    }
    return Promise.resolve(legacyCopy(text));
  }

  /* ---------- copy buttons ---------- */
  Array.prototype.forEach.call(document.querySelectorAll("[data-pt-copy]"), function (btn) {
    btn.addEventListener("click", function () {
      var target = document.getElementById(btn.getAttribute("data-pt-copy"));
      if (!target) return;
      var text = target.value || target.textContent || "";
      copyText(text).then(function (ok) {
        var copyStatus = document.getElementById("ptCopyStatus");
        if (!copyStatus) return;
        copyStatus.textContent = ok ? MSG[lang].copied : MSG[lang].copyFail;
        copyStatus.classList.toggle("is-error", !ok);
      });
    });
  });

  /* ---------- reset (새로 신청하기) ---------- */
  var resetBtn = document.getElementById("ptReset");
  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      var form = document.getElementById("partnerForm");
      clearRecord();
      if (form) form.reset();
      showForm();
    });
  }

  /* ---------- partner application form ---------- */
  (function setupForm() {
    var form = document.getElementById("partnerForm");
    if (!form) return;
    var statusEl = form.querySelector(".form-status");
    var submitBtn = document.getElementById("ptSubmit");
    var submitting = false;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (submitting) return;

      if (statusEl) {
        statusEl.textContent = "";
        statusEl.classList.remove("is-error");
      }
      if (!form.reportValidity()) return;

      if (!window.Intake) {
        if (statusEl) {
          statusEl.textContent = MSG[lang].noIntake;
          statusEl.classList.add("is-error");
        }
        return;
      }

      /* 현재 언어로 라벨(data-label)을 맞춘 뒤 전송 */
      Array.prototype.forEach.call(form.querySelectorAll("[data-label-ko]"), function (el) {
        var val = el.getAttribute("data-label-" + lang);
        if (val != null) el.setAttribute("data-label", val);
      });

      submitting = true;
      var idleText = submitBtn ? (submitBtn.getAttribute("data-" + lang) || submitBtn.textContent) : "";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = submitBtn.getAttribute("data-loading-" + lang) || "Sending…";
      }

      window.Intake.sendForm("sagelab", FORM_NAME, form).then(function (res) {
        submitting = false;
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = idleText;
        }

        if (res && res.ok && !res.fallback) {
          var code = deriveCode(res.wait, res.id);
          var rec = { code: code, wait: res.wait || "", at: Date.now() };
          saveRecord(rec);
          showResult(rec, true);
          return;
        }

        if (statusEl) {
          statusEl.textContent = (res && res.fallback) ? MSG[lang].fallback : MSG[lang].failed;
          statusEl.classList.add("is-error");
        }
      });
    });
  })();

  /* ---------- language buttons / popstate ---------- */
  Array.prototype.forEach.call(document.querySelectorAll("[data-pt-lang]"), function (btn) {
    btn.addEventListener("click", function () {
      applyLang(btn.getAttribute("data-pt-lang"), true);
    });
  });
  window.addEventListener("popstate", function () {
    applyLang(readLangFromUrl() || "ko", false);
  });

  /* ---------- simplified sign-in (Google · Kakao) — partner-auth.js 어댑터 ---------- */
  (function setupAuth() {
    var zone = document.getElementById("ptAuth");
    var auth = window.SageLabPartnerAuth;
    if (!zone || !auth || typeof auth.mount !== "function") return;
    auth.mount(zone, {
      onSignIn: function (user) {
        if (!user) return;
        var nameInput = document.getElementById("f-pt-name");
        var emailInput = document.getElementById("f-pt-email");
        if (emailInput && user.email && !emailInput.value) emailInput.value = user.email;
        if (nameInput && user.name && !nameInput.value) nameInput.value = user.name;
        if (emailInput) {
          try { emailInput.focus({ preventScroll: true }); } catch (e) {}
        }
      },
      onError: function () {}
    });
  })();

  /* ---------- init ---------- */
  var saved = loadRecord();
  if (saved) showResult(saved, false);
  applyLang(initialLang(), false);

  var navToggleEl = document.getElementById("navToggle");
  if (navToggleEl) {
    navToggleEl.addEventListener("click", function () {
      window.setTimeout(function () {
        var open = document.body.classList.contains("nav-open");
        navToggleEl.setAttribute("aria-label",
          lang === "en" ? (open ? "Close menu" : "Open menu") : (open ? "메뉴 닫기" : "메뉴 열기"));
      }, 0);
    });
  }
})();
