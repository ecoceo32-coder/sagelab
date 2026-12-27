/* SAGE LAB — 레퍼럴 파트너 간편 로그인 어댑터 (Google · Kakao · 2단계)
   ------------------------------------------------------------------
   세이지랩은 정적 GitHub Pages 사이트입니다. OAuth 제공자 설정이 아직 연결되지
   않았으므로 enabled = false 이고, 이 동안에는 어떤 로그인 버튼도 화면에 그리지 않습니다.

   추후 Supabase 또는 Firebase OAuth 를 붙일 때 이 파일의 어댑터만 교체하면 됩니다.
   partner.js 는 아래 공개 API 만 사용하므로 신청·코드 발급·링크 생성 흐름은 그대로 유지됩니다.

   [2단계 흐름]
     1단계  Google / Kakao 버튼 클릭 → SageLabPartnerAuth.signIn(provider)
            → 제공자 OAuth (예: supabase.auth.signInWithOAuth({ provider: "google" }))
            → 로그인 결과 { user: { email, name, provider } } 반환
     2단계  partner.js 의 onSignIn(user) 가 이름·이메일을 폼에 채우고(code 발급은 폼 제출과 동일)
            → 이미 발급된 코드가 있으면 서버 조회로 그 코드/링크를 다시 표시

   공개 API
     window.SageLabPartnerAuth.providers   ["google", "kakao"]
     window.SageLabPartnerAuth.enabled     OAuth 설정 완료 시 true 로 전환
     window.SageLabPartnerAuth.getUser()   현재 로그인 사용자 | null
     window.SageLabPartnerAuth.signIn(provider) → Promise<user>
     window.SageLabPartnerAuth.signOut()   → Promise<void>
     window.SageLabPartnerAuth.onChange(fn) 로그인 상태 변경 구독
     window.SageLabPartnerAuth.mount(container, handlers)
        – enabled === true 일 때만 container 에 Google/Kakao 버튼 2개를 렌더링
        – handlers.onSignIn(user, provider), handlers.onError(err, provider)
*/
(function (w) {
  "use strict";

  /* 버튼 컴포넌트 정의: [data-ko]/[data-en] 로 partner.js 의 언어 전환에 함께 반응 */
  var PROVIDERS = [
    { id: "google", ko: "Google 계정으로 계속", en: "Continue with Google" },
    { id: "kakao", ko: "카카오 계정으로 계속", en: "Continue with Kakao" }
  ];

  var listeners = [];

  var adapter = {
    /* 지금은 꺼둔다. Supabase/Firebase 설정 후 true 로 바꾸면 partner.js 가 버튼을 그린다. */
    enabled: false,

    providers: PROVIDERS.map(function (p) { return p.id; }),

    user: null,

    getUser: function () { return adapter.user; },

    onChange: function (fn) {
      if (typeof fn === "function") listeners.push(fn);
    },

    _emit: function () {
      listeners.forEach(function (fn) {
        try { fn(adapter.user); } catch (e) {}
      });
    },

    /* 1단계 — OAuth 로그인. (추후 연결 지점 ①)
       Supabase 예:
         return supabase.auth.signInWithOAuth({
           provider: provider === "kakao" ? "kakao" : "google",
           options: { redirectTo: location.origin + "/partner/?lang=" + lang }
         }).then(readUserFromSession);
       Firebase 예:
         var p = provider === "google" ? new GoogleAuthProvider() : new KakaoAuthProvider();
         return signInWithPopup(firebaseAuth, p).then(readUserFromAuth);
    */
    signIn: function (provider) {
      if (!adapter.enabled) {
        return Promise.reject(new Error("oauth_not_configured"));
      }
      if (adapter.providers.indexOf(provider) === -1) {
        return Promise.reject(new Error("unknown_provider"));
      }
      /* ▼ OAuth 연결 전까지는 여기서 멈춘다 ▼ */
      return Promise.reject(new Error("oauth_not_configured"));
    },

    signOut: function () {
      adapter.user = null;
      adapter._emit();
      return Promise.resolve();
    },

    /* enabled === true 일 때만 Google/Kakao 버튼 2개를 렌더링한다. */
    mount: function (container, handlers) {
      if (!container) return;
      container.innerHTML = "";
      if (!adapter.enabled) {
        container.hidden = true;
        return;
      }
      var doc = w.document;
      PROVIDERS.forEach(function (p) {
        var btn = doc.createElement("button");
        btn.type = "button";
        btn.className = "pt-auth-btn pt-auth-btn--" + p.id;
        btn.setAttribute("data-auth-provider", p.id);
        btn.setAttribute("data-ko", p.ko);
        btn.setAttribute("data-en", p.en);
        btn.textContent = p.ko;
        btn.addEventListener("click", function () {
          adapter.signIn(p.id).then(function (user) {
            adapter.user = user || null;
            adapter._emit();
            if (handlers && typeof handlers.onSignIn === "function") {
              handlers.onSignIn(adapter.user, p.id);
            }
          }, function (err) {
            if (handlers && typeof handlers.onError === "function") {
              handlers.onError(err, p.id);
            }
          });
        });
        container.appendChild(btn);
      });
      container.hidden = false;
    }
  };

  w.SageLabPartnerAuth = adapter;
})(window);
