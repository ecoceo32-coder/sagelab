# 세이지랩 (SAGE LAB) — sagelab.kr

**올리브영 미입점 인디·중소 K-뷰티 큐레이션 & 해외 바이어·역직구 특화 온라인 마켓플레이스**

- 라이브(공식 도메인): https://sagelab.kr/ (GitHub Pages: `ecoceo32-coder/sagelab`, `main` 브랜치 루트)
- 임시 주소: https://ecoceo32-coder.github.io/sagelab/ (CNAME 연결로 https://sagelab.kr/ 로 이동)
- 운영사: 글로벌씨엔에스 (Global CNS) · 대표 정주필 · 사업자등록번호 211-08-02448 · 통신판매업신고 제 2012-서울서초-1425호 · 서울특별시 서초구 강남대로 365, 1709호 (06621) · info@sagelab.kr
- 로고: 확정 B안(열린 나침반 원 + 세 잎 세이지) — `assets/img/sagelab-logo-horizontal.png` / `-light.png` / `sagelab-logo-stacked.png` / `sagelab-icon.png` / `favicon.png`
- 주의: 세이지랩은 올리브영과 제휴·협력 관계가 없습니다. ‘올리브영 미입점’은 세이지랩의 큐레이션 기준을 뜻합니다.

## 디자인

- 밝고 사람이 만든 듯한 주간 에디토리얼 톤 (세이지 그린 `#5F7F63` / 딥 포레스트 `#1F3329` / 웜 아이보리 `#F7F5EF`).
- `assets/css/style.css` · `kbeauty.css` · `network.css` 공용 컴포넌트 위에 `assets/css/sagelab.css`가 토큰과 신규 섹션(`sl-*`)을 얹습니다.
- 제목은 Noto Serif KR(한글 세리프) + Pretendard 본문. Global CNS 패밀리 CI는 푸터의 `CNS | SAGE LAB · A Global CNS Family Brand` 라인과 헤더 로고로 표기합니다.

## 구성

| 경로 | 설명 |
| --- | --- |
| `index.html` | 세이지랩 메인 — 히어로, K-뷰티 수출 지표, 큐레이션 기준 4(+검증 5), 포지셔닝, 6대 카테고리, 브랜드 스토어프론트 3곳, 해외 바이어·역직구·브랜드 안내, 글로벌 네트워크 요약, 5단계 안전 거래, 수출 인사이트 3편, FAQ 5, 듀얼 문의 폼 (KO/EN 전환) |
| `kbeauty/index.html` | K-뷰티 도매 카탈로그 — 시장 인사이트(식약처 수출 통계·6대 카테고리 수요), 큐레이션 트랙 2, 글로벌 바이어·총판 네트워크(팩트 카드 4 + 27개국 세계 지도), 12종 쇼룸(카테고리 필터·샘플 문의), 스토어프론트 2곳, 5단계 거래·거래 조건, FAQ 5, 듀얼 문의 폼 (KO/EN 전환) |
| `everytoktok/index.html` | 에브리톡톡 × 아토리셋((주)드림인) 브랜드 스토어프론트 — SKU 3종·카톤 스펙·MOQ 500개·결제 후 7일·FOB Korea. EN 기본 / KO 전환(`?lang=ko`), RFQ 폼 |
| `dearyoucosmetic/index.html` | 디얼유코스메틱((주)디얼유코스메틱) 브랜드 스토어프론트 — 투포라·루미네라·힐리스 엑소우라 5개 SKU. Price: Upon RFQ. EN 기본 / KO 전환(`?lang=ko`), RFQ 폼 |
| `mdspick/index.html` | 엠디스픽((주)딥런 · MD’SPICK) 브랜드 스토어프론트 — 테카테카·테카테카 RX·드 바리스타·드 아티장 12개 SKU. Price: Upon RFQ · FOB Korea / EXW. EN 기본 / KO 전환(`?lang=ko`), RFQ 폼 |
| `blog/index.html` | K-뷰티 수출 인사이트 목록 — K-뷰티 글 9편 (이관 8편 + 세이지랩 비전 글 1편) |
| `blog/<slug>/index.html` | K-뷰티 수출 인사이트 9편 — canonical·내부 링크·구조화 데이터를 sagelab.kr 기준으로 변경 (`2026-sagelab-big-picture-vision-roadmap` = 세이지랩 큰 그림·양방향 레퍼럴 비전 글) |
| `privacy/index.html` | 개인정보처리방침 (해외 바이어·역직구 문의 · 브랜드 입점 신청 기준) |
| `partner/index.html` | 레퍼럴 파트너 — ① 안내 3줄 → ② `#partnerForm` 신청 → ③ 제출 즉시 접수번호 기반 파트너 코드(`SL-...`)와 전용 링크 2종(`?ref=<CODE>#brand-form` · `?ref=<CODE>#buyer-form`) 복사 버튼 발급 (KO/EN) |
| `local-seeding/index.html` · `local-seeding/local-seeding.js` | 로컬 체험단 — 해외 현지 실사용자 시딩·캠퍼스·커뮤니티 행사 협찬 소개. 세계지도(국가별 예시 데이터)·대표 체험단 모달·브랜드 의뢰서(`#lsBrandForm`)·체험단 신청서(`#lsMemberForm`) (KO) |
| `assets/css/sagelab.css` | 세이지랩 테마(토큰 오버라이드 + 메인 신규 섹션) |
| `assets/js/kbeauty.js` | KO/EN 전환, 쇼룸 필터, 샘플 문의, 듀얼 폼 제출 (site key `sagelab`) · `?ref=` 귀속은 공용 `referral.js` 에 위임 |
| `assets/js/referral.js` | 전 페이지 공용 `?ref=<CODE>` 자동 귀속 — 30일 보관(첫 코드 우선) · 모든 `form.apply-form`/`form[data-form-name]` 에 `referral_code`(숨김) 자동 주입·전송 |
| `assets/js/partner.js` · `partner-auth.js` | `/partner/` 파트너 신청 폼·접수번호 기반 코드 발급·전용 링크 2종·복사 버튼, 그리고 Google·Kakao 간편 로그인 2단계용 OAuth 어댑터(`SageLabPartnerAuth`, 현재 `enabled=false`) |
| `assets/js/everytoktok.js` · `dearyoucosmetic.js` · `mdspick.js` | 스토어프론트 EN/KO 전환·갤러리·RFQ 폼 (site key `sagelab`) |
| `assets/js/intake.js` | 공용 Google Apps Script 접수 웹앱(`homepage-intake`) 전송 헬퍼 |
| `assets/css/local-seeding.css` · `assets/vendor/d3.min.js` · `topojson-client.min.js` · `assets/data/countries-110m.js` | 로컬 체험단 전용 스타일 및 로컬 내장 세계지도 라이브러리·데이터 |
| `assets/js/network-map.js` · `assets/data/global-network.json` · `assets/vendor/leaflet/` · `assets/img/flags/` | 27개국 506곳 글로벌 바이어·총판 DB 세계 지도 (공개 출처 집계·개인정보 비공개) |
| `assets/img/sagelab-hero.jpg/.webp` | 메인 히어로 — 자연광 아래 오크 선반·세이지 잎·빈 큐레이션 카드 (자체 제작 이미지) |
| `assets/img/og-sagelab.png` | Open Graph 대표 이미지 (1200×630) |
| `assets/img/blog/sagelab-vision-hero.jpg` · `sagelab-vision-og.jpg` | 세이지랩 큰 그림(비전) 블로그 대표 이미지 (1280×800) · OG 이미지 (1200×630) |
| `robots.txt`, `sitemap.xml`, `llms.txt`, `CNAME` | 검색·AI 크롤러 안내, 사이트맵, 도메인 |

## 이관 내역 (오더메이트 → 세이지랩, 2026-12-25)

- `ordermate.io.kr/kbeauty/` → `sagelab.kr/kbeauty/` (헤더·푸터·JSON-LD·문의 폼·카피 전면 재구성)
- `ordermate.io.kr/everytoktok/` → `sagelab.kr/everytoktok/`
- `ordermate.io.kr/dearyoucosmetic/` → `sagelab.kr/dearyoucosmetic/`
- K-뷰티 관련 블로그 8편 → `sagelab.kr/blog/<slug>/`
  - `2026-global-hair-care-export-guide` · `2026-middle-east-halal-cosmetics-guide` · `2026-k-beauty-export-annual-report` · `2026-japan-k-beauty-offline-wholesale-guide` · `2026-us-k-beauty-mocra-distributor-guide` · `2026-europe-cpnp-k-beauty-import-guide` · `2026-vietnam-k-beauty-channel-guide` · `2026-k-beauty-export-strategy`
- 오더메이트의 산업 B2B 페이지(메인 랜딩·파트너·레퍼럴)와 K-푸드·K-패션·수출실무 블로그 글은 이관하지 않았습니다.

## 신청 폼 연동

- 엔드포인트: 공용 Google Apps Script 웹앱 `homepage-intake`
  `https://script.google.com/macros/s/AKfycbzUdCHz-QzJ_j--yq1klr6GLsvODcN6lSFvLZ2AtEyr4Tjj36pgZISmFRJFI0fgggoC/exec`
- `site`: `sagelab` (앱 스크립트 `SITES.sagelab`, 접수번호 접두사 `SL-2026-`)
- `form`:
  - `세이지랩 해외 바이어 도매 문의` (index·kbeauty `#buyerForm`) — 회사명·담당자명·업무 이메일·국가/타깃 시장·채널 유형(역직구·개인 구매 포함)·관심 카테고리·관심 패키지·수량·희망 단가·상세·동의
  - `세이지랩 브랜드 입점 신청` (index·kbeauty `#brandForm`) — 회사명·브랜드명·담당자·이메일·희망 트랙(Track 1 미입점 인디·중소 / Track 2 CGMP·ISO22716 제조사·OEM/ODM)·주력 카테고리·인증·수출 실적·공식 URL·희망 FOB 할인율·MOQ·소개·해외 판매·이미지 사용 동의
  - `에브리톡톡 브랜드 도매 문의 (RFQ)` · `디얼유코스메틱 브랜드 도매 문의 (RFQ)` · `MD’SPICK 브랜드 도매 문의 (RFQ)` (각 스토어프론트 `#rfqForm`)
  - `세이지랩 레퍼럴 파트너 신청` (`partner/` `#partnerForm`) — 담당자명·업무 이메일·소개 대상(공급 브랜드·제조사 / 해외 바이어·판매처 / 둘 다)·소개 채널·메모·개인정보 동의. 접수 즉시 접수번호(`wait`)의 숫자로 파트너 코드 `SL-<숫자>` 를 만들어 화면에 표시하고, 이 브라우저에 기록(`localStorage sl_partner_v1`)을 남긴다.
  - `세이지랩-로컬체험단-브랜드의뢰` (`local-seeding/` `#lsBrandForm`) — 브랜드명·담당자·이메일·제품군·희망 국가·방식·간단한 문의 내용·개인정보 동의
  - `세이지랩-로컬체험단-참여신청` (`local-seeding/` `#lsMemberForm`) — 이름(닉네임)·이메일·거주 국가·도시·관심 분야·주로 쓰는 SNS 링크·개인정보 동의
- 저장처: 구글 시트 `홈페이지_통합_접수_DB` (오더메이트 등 다른 사이트와 같은 시트·웹앱)
- 제출 즉시 접수번호(`SL-2026-0001` 형식)를 발급해 응답 `wait`로 돌려주고, 신청자 확인 메일을 발송합니다.
- 확인 메일 문구·관리자 알림은 Apps Script `SITES.sagelab` 설정을 따릅니다.
- 폼 제출이 어려우면 `info@sagelab.kr`로 문의하도록 안내합니다.
- 추천인 코드 자동 귀속(2026-12-27): `assets/js/referral.js` 가 전 페이지에서 `?ref=<CODE>` 를 읽어 `localStorage sl_ref_code_v1` 에 **30일** 보관한다(이미 유효한 코드가 있으면 첫 코드 유지). 메인·kbeauty·스토어프론트 3곳의 모든 신청 폼(`#buyerForm`·`#brandForm`·`#rfqForm`)과 `/partner/` 폼은 숨김 `input[name="referral_code"]`(`data-label="추천인 코드"`)로 자동 전송하며, 화면에는 추천인 입력칸·배지를 보여 주지 않는다. 파트너 전용 링크: `https://sagelab.kr/?ref=<CODE>#brand-form` · `https://sagelab.kr/?ref=<CODE>#buyer-form`.
- 파트너 ?ref= 유입 클릭 집계(2027-01-02): 전 페이지(27개 HTML) `</body>` 직전에 `https://ecoceo32-coder.github.io/partner-portal/ref_tracker.js`(`data-site="sagelab"`) 한 줄. `?ref=<CODE>`(파트너 코드 · 대시보드 초대 코드 `SL-XXXXXX`)를 30일 `pp_ref`(localStorage+쿠키)에 저장하고 Supabase `record_ref_click` RPC로 클릭을 기록한다(공개 publishable 키만 사용). 폼 전달은 위 `referral.js`가 담당.


## 도메인 연결 (sagelab.kr)

1. 저장소 루트 `CNAME` 파일: `sagelab.kr`
2. 가비아 DNS 레코드
   - `A` `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` `www` → `ecoceo32-coder.github.io.`
   - 이메일 포워딩(Forward Email): `MX @` 10 `mx1.forwardemail.net.`, `MX @` 20 `mx2.forwardemail.net.`, `TXT @` `forward-email=ecoceo32@gmail.com`, `TXT @` `v=spf1 a mx include:spf.forwardemail.net ~all`
3. GitHub Pages: Custom domain `sagelab.kr`, Enforce HTTPS
4. 검색 등록(도메인 연결 후): Google Search Console · 네이버 서치어드바이저 · Bing Webmaster

## 검색 (SEO · GEO)

- 모든 페이지에 title·description·canonical·hreflang(ko/en/x-default)·Open Graph·Twitter 카드·JSON-LD(Organization/WebSite/WebPage/Service/ItemList/FAQPage/BreadcrumbList/Article/Blog) 포함.
- `robots.txt`(Googlebot·Yeti·Bingbot·Daumoa·AI 크롤러 허용), `sitemap.xml`(16 URL), `llms.txt`(사이트·페이지·스토어프론트·블로그 9편 요약).
- 페이지별 KO/EN 전환: 메인·kbeauty·블로그는 KO 기본(`?lang=en` 토글), 스토어프론트는 EN 기본(`?lang=ko`).

## 금지 규칙 (유지)

- 이모지 0건 · 전화번호·카카오톡 링크 0건 (`info@sagelab.kr`·문의 폼만) · `한인·유학생·교민·동포·재외` 0건 · `준비중` 0건 · `가상자산` 대신 `디지털자산` · 허위 수치·가상 고객사례 없음.
- ‘올리브영 미입점’은 큐레이션 기준이며 올리브영과 제휴·협력 관계가 아님을 푸터·히어로에 명시.
