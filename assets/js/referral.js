/* SAGE LAB — 추천(레퍼럴) 코드 자동 귀속 (?ref=<CODE>) · 전 페이지 공용
   ------------------------------------------------------------------
   1. 어느 페이지로 들어와도 주소의 ?ref=<CODE> 를 읽어 localStorage 에 30일간 보관한다.
      - 이미 유효한(30일 이내) 코드가 있으면 그 첫 코드를 유지한다 (첫 귀속 우선).
      - 30일이 지나면 새 ?ref= 코드로 교체된다.
   2. 모든 신청 폼(form.apply-form / form[data-form-name])의
      input[name="referral_code"] 에 코드를 자동으로 채운다.
      - 폼에 해당 input 이 없으면 숨김용 text input 을 자동으로 넣어 준다.
      - Intake.js 의 collect() 는 type="hidden" 을 건너뛰므로 type="text" +
        kb-visually-hidden(화면에 보이지 않음) 으로 두어 '추천인 코드' 필드로 전송되게 한다.
   3. 화면에는 배지·입력칸을 보여 주지 않는다. 방문자는 코드를 신경 쓰지 않아도 된다.
   4. 공개 API: window.SageLabRef = { get, capture, apply, clear, normalize, buildLink, TTL_DAYS }
   5. 이 파일 하나만 바꾸면 모든 페이지(메인·kbeauty·스토어프론트 3곳·블로그·partner)에 동일 적용된다.
*/
(function (w) {
  "use strict";

  var STORAGE_KEY = "sl_ref_code_v1"; /* localStorage — 기존 키 유지 */
  var SESSION_KEY = "sl_ref_code"; /* sessionStorage — 기존 키 유지 */
  var TTL_DAYS = 30;
  var TTL_MS = TTL_DAYS * 24 * 60 * 60 * 1000;
  var SITE_ORIGIN = "https://sagelab.kr";
  var FIELD_LABEL = "추천인 코드";

  var currentCode = "";

  /* 영문·숫자·하이픈·밑줄만 허용 (예: SL-KHJ01 · partner01 · s_kdh · b_xyz). 그 외 문자가 있으면 무시 */
  function normalize(raw) {
    var s = String(raw == null ? "" : raw).trim();
    if (!s) return "";
    if (!/^[A-Za-z0-9_-]{2,32}$/.test(s)) return "";
    return s;
  }

  function localStore() {
    try { return w.localStorage; } catch (e) { return null; }
  }
  function sessionStore() {
    try { return w.sessionStorage; } catch (e) { return null; }
  }

  function readFrom(store, key) {
    if (!store) return null;
    try {
      var raw = store.getItem(key);
      if (!raw) return null;
      var obj = JSON.parse(raw);
      if (!obj || typeof obj.code !== "string") return null;
      var code = normalize(obj.code);
      var at = Number(obj.at) || 0;
      if (!code || code !== obj.code) return null;
      if (!at || (Date.now() - at) >= TTL_MS) return null;
      if (at > Date.now() + 5 * 60 * 1000) return null; /* 시계 오류 방지 */
      return { code: code, at: at };
    } catch (e) {
      return null;
    }
  }

  function readStored() {
    var rec = readFrom(localStore(), STORAGE_KEY);
    if (rec) return rec;
    return readFrom(sessionStore(), SESSION_KEY);
  }

  function writeStored(code) {
    var payload = JSON.stringify({ code: code, at: Date.now() });
    try { var l = localStore(); if (l) l.setItem(STORAGE_KEY, payload); } catch (e) {}
    try { var s = sessionStore(); if (s) s.setItem(SESSION_KEY, payload); } catch (e) {}
  }

  function clearStored() {
    try { var l = localStore(); if (l) l.removeItem(STORAGE_KEY); } catch (e) {}
    try { var s = sessionStore(); if (s) s.removeItem(SESSION_KEY); } catch (e) {}
  }

  function refFromUrl() {
    try {
      return normalize(new URLSearchParams(w.location.search).get("ref"));
    } catch (e) {
      return "";
    }
  }

  /* ?ref= 를 읽어 30일 보관. 유효한 코드가 이미 있으면 첫 코드를 유지한다. */
  function capture() {
    var incoming = refFromUrl();
    var rec = readStored();
    if (incoming) {
      if (rec) {
        currentCode = rec.code;
        return currentCode;
      }
      writeStored(incoming);
      currentCode = incoming;
      return currentCode;
    }
    if (rec) {
      currentCode = rec.code;
    } else {
      currentCode = "";
      clearStored();
    }
    return currentCode;
  }

  function get() {
    if (currentCode) return currentCode;
    var rec = readStored();
    if (rec) {
      currentCode = rec.code;
      return currentCode;
    }
    return "";
  }

  function ensureField(form) {
    var existing = form.querySelector('input[name="referral_code"]');
    if (existing) return existing;
    var input = w.document.createElement("input");
    input.setAttribute("type", "text");
    input.setAttribute("name", "referral_code");
    input.setAttribute("class", "kb-visually-hidden sl-ref-field");
    input.setAttribute("tabindex", "-1");
    input.setAttribute("autocomplete", "off");
    input.setAttribute("aria-hidden", "true");
    input.setAttribute("data-label", FIELD_LABEL);
    input.value = "";
    /* kbeauty.css 가 없는 페이지(블로그 등)에서도 확실히 보이지 않게 */
    input.style.position = "absolute";
    input.style.width = "1px";
    input.style.height = "1px";
    input.style.padding = "0";
    input.style.margin = "-1px";
    input.style.overflow = "hidden";
    input.style.clip = "rect(0, 0, 0, 0)";
    input.style.whiteSpace = "nowrap";
    input.style.border = "0";
    input.style.opacity = "0";
    input.style.pointerEvents = "none";
    form.appendChild(input);
    return input;
  }

  function apply(root) {
    var scope = root && root.querySelectorAll ? root : w.document;
    if (!scope) return get();
    var code = get() || "";
    Array.prototype.forEach.call(scope.querySelectorAll("form.apply-form, form[data-form-name]"), function (form) {
      var el = form.querySelector('input[name="referral_code"]');
      if (!el) el = ensureField(form);
      el.value = code;
    });
    Array.prototype.forEach.call(scope.querySelectorAll('input[name="referral_code"]'), function (el) {
      if (el.value !== code) el.value = code;
    });
    return code;
  }

  /* 파트너 전용 링크: https://sagelab.kr/?ref=<CODE>#brand-form | #buyer-form */
  function buildLink(code, target) {
    var c = normalize(code || get());
    var hash = target === "brand" ? "#brand-form" : (target === "buyer" ? "#buyer-form" : "");
    return SITE_ORIGIN + "/?ref=" + encodeURIComponent(c) + hash;
  }

  var doc = w.document;

  /* Intake.collect() 가 폼을 읽기 전(캡처 단계)에 값을 최신으로 맞춘다. */
  doc.addEventListener("submit", function () { apply(doc); }, true);
  /* '새로 신청하기' 등 form.reset() 직후 다시 채운다. (reset 이벤트는 값 초기화 전에 발생) */
  doc.addEventListener("reset", function () {
    w.setTimeout(function () { apply(doc); }, 0);
  }, true);
  /* 뒤로 가기(bfcache) 복원 시에도 다시 반영 */
  w.addEventListener("pageshow", function () { capture(); apply(doc); });
  /* 다른 탭에서 ?ref= 로 들어온 경우 동기화 */
  w.addEventListener("storage", function (ev) {
    if (!ev || (ev.key !== STORAGE_KEY && ev.key !== SESSION_KEY)) return;
    currentCode = "";
    var rec = readStored();
    currentCode = rec ? rec.code : "";
    apply(doc);
  });

  capture();
  if (doc.readyState === "loading") {
    doc.addEventListener("DOMContentLoaded", function () { apply(doc); });
  } else {
    apply(doc);
  }

  w.SageLabRef = {
    STORAGE_KEY: STORAGE_KEY,
    SESSION_KEY: SESSION_KEY,
    TTL_DAYS: TTL_DAYS,
    normalize: normalize,
    capture: capture,
    get: get,
    apply: apply,
    buildLink: buildLink,
    clear: function () { clearStored(); currentCode = ""; apply(doc); }
  };
})(window);
