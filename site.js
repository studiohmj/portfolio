/* 장훈민 포트폴리오 공통 스크립트
   작업을 추가하거나 순서를 바꿀 때는 아래 WORKS만 고치면 메뉴, 목록, 이전 다음 이동이 함께 바뀝니다.
   s 파일 이름, n 제목, d 한 줄 설명, y 연도, i 썸네일, k 검색에 걸릴 낱말(화면에는 안 보입니다) */
const WORKS = [
  {
    g: "Branding Design",
    k: "브랜딩 브랜드 로고 심볼 아이덴티티 포스터 패키지 굿즈 명함 bi ci logo poster 모션 영상 motion film video",
    items: [
      { s: "leporem", n: "Leporem", d: "시각장애인을 위한 향수 브랜드", k: "레포렘 점자 nfc 접근성 배리어프리", m: "Branding Design, 2024", y: "2024", i: "img/thumb-leporem.webp" },
      { s: "ikseondong", n: "청정익선", d: "익선동 환경 보호 캠페인 브랜드", k: "한옥 쓰레기통", m: "Branding Design, 2024", y: "2024", i: "img/thumb-ikseondong.webp" },
      { s: "bulkkae", n: "불깨", d: "갓 쓴 도깨비 떡볶이 브랜드", k: "bulkkae 떡볶이 도깨비 캐릭터 팝업 음식 klogan", m: "Branding Design, 2026", y: "2026", i: "img/thumb-bulkkae.webp" },
      { s: "askekki", n: "아스께끼", d: "한국 전통 간식을 얹은 소프트아이스크림 브랜드", k: "askekki 아이스크림 디저트 약과 캐릭터 팝업 klogan", m: "Branding Design, 2026", y: "2026", i: "img/thumb-askekki.webp?v=2" },
      { s: "vogrodi", n: "Vogrodi", d: "공정하고 안전한 패션 경매 플랫폼", k: "보그로디 리셀 명품", m: "Branding Design, 2024", y: "2024", i: "img/thumb-vogrodi.webp?v=5" },
      { s: "pacemaker", n: "Pacemaker", d: "20대 취업 조력 브랜드", k: "페이스메이커 mbti jbti 팝업 앱", m: "Branding Design, 2024", y: "2024", i: "img/thumb-pacemaker.webp" },
      {
        s: "yellowhouse",
        n: "Yellow House",
        d: "신진 예술가를 위한 전시 카페 브랜드",
        k: "옐로우하우스 옐로하우스 갤러리",
        m: "Branding Design, 2024",
        y: "2024",
        i: "img/thumb-yellowhouse.webp?v=5",
      },
      { s: "forcare", n: "For Care", d: "청각장애인을 위한 의료 앱 브랜드", k: "포케어 병원 자막 수어 접근성", m: "Branding Design, 2024", y: "2024", i: "img/thumb-forcare.webp" },
      { s: "hangyeol", n: "한결", d: "노인 미술치료 프로그램 브랜드", k: "hangyeol 달력 캘리그라피", m: "Branding Design, 2024", y: "2024", i: "img/thumb-hangyeol.webp" },
      {
        s: "neulpureun",
        n: "늘푸른",
        d: "은퇴 노인을 위한 복합 문화 공간 브랜드",
        m: "Branding Design, 2024",
        y: "2024",
        i: "img/thumb-neulpureun.webp",
      },
    ],
  },
  {
    g: "Web Design",
    k: "웹 웹사이트 웹디자인 홈페이지 사이트 랜딩 퍼블리싱 반응형 html css",
    items: [
      {
        s: "bulkkae-web",
        n: "불깨 웹사이트",
        d: "눌러 보는 브랜드 가이드와 카페24 쇼핑몰",
        k: "bulkkae 떡볶이 도깨비 브랜드가이드 가이드라인 쇼핑몰 자사몰 이커머스 상세페이지 cafe24 klogan",
        m: "Web Design, 2026",
        y: "2026",
        i: "img/thumb-bulkkae-web.webp",
      },
      {
        s: "askekki-web",
        n: "아스께끼 웹사이트",
        d: "녹아내리는 화면으로 만든 브랜드 가이드 사이트",
        k: "askekki 아이스크림 브랜드가이드 가이드라인 캐릭터 klogan",
        m: "Web Design, 2026",
        y: "2026",
        i: "img/thumb-askekki-web.webp",
      },
      {
        s: "kk",
        n: "KK Futsal Park",
        d: "의정부 실내, 루프탑 풋살장 웹사이트",
        k: "케이케이 풋살 축구 클라이언트 외주 의뢰 실무 스포츠",
        m: "Web Design, Client Work, 2026",
        y: "의뢰 작업, 2026",
        i: "img/thumb-kk.webp?v=2",
      },
      {
        s: "ihwa",
        n: "이화공부방",
        d: "초등 학습 공부방 랜딩 페이지",
        k: "클라이언트 외주 의뢰 실무 학원 교육",
        m: "Web Design, Client Work, 2026",
        y: "의뢰 작업, 2026",
        i: "img/thumb-ihwa.webp?v=5",
      },
      {
        s: "naturia",
        n: "Naturia",
        d: "헤어케어 브랜드 공식몰 리뉴얼 제안과 카페24 적용",
        k: "나투리아 쇼핑몰 자사몰 이커머스 상세페이지 cafe24",
        m: "Web Design, 2026",
        y: "2026",
        i: "img/thumb-naturia.webp",
      },
      {
        s: "lumora",
        n: "Lumora",
        d: "커서를 따라 이미지가 드러나는 스튜디오 웹사이트",
        k: "루모라 마우스오버",
        m: "Mouseover Web, Personal, 2026",
        y: "2026",
        i: "img/thumb-lumora.webp",
      },
      {
        s: "orvale",
        n: "Orvale",
        d: "흑백 사진 위로 색이 드러나는 스튜디오 웹사이트",
        k: "오르베일 오르발레 마우스오버",
        m: "Mouseover Web, Personal, 2026",
        y: "2026",
        i: "img/thumb-orvale.webp",
      },
    ],
  },
  {
    g: "UX/UI Design",
    k: "앱 어플 app 모바일 화면 인터랙션 인터렉션 유엑스 유아이 uxui ux ui",
    items: [
      { s: "edustay", n: "Edustay", d: "교육과 숙박을 연결하는 서비스 플랫폼", k: "에듀스테이 홈스테이 숙소 유학 영상 motion film video", m: "UX/UI Design, 2025", y: "2025", i: "img/thumb-edustay.webp?v=5" },
      {
        s: "nunchi",
        n: "눈치코치",
        d: "처음 겪는 상황을 미리 연습하는 앱과 웹",
        m: "App, Web Design, 2026",
        y: "2026",
        i: "img/thumb-nunchi.webp?v=5",
      },
      {
        s: "bloom",
        n: "Hands Bloom",
        d: "손을 펼치면 꽃이 피는 인터랙티브 웹",
        k: "블룸 핸즈블룸 꽃 손동작",
        m: "Hand Interaction, 2026",
        y: "2026",
        i: "img/thumb-bloom.webp",
      },
      {
        s: "breathing-structure",
        n: "Breathing Structure",
        d: "Three.js로 만든 3D 인터랙티브 설치 작품",
        k: "브리딩 스트럭처 쓰리제이에스 손동작",
        m: "Interactive, 2026",
        y: "2026",
        i: "img/thumb-breathing-structure.webp",
      },
    ],
  },
];
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s),
    $$ = (s, r = document) => [...r.querySelectorAll(s)],
    root = document.documentElement;
  const el = (h) => {
    const t = document.createElement("template");
    t.innerHTML = h.trim();
    return t.content.firstElementChild;
  };
  const store = {
    get(k, s) {
      try {
        return (s ? sessionStorage : localStorage).getItem(k);
      } catch {
        return null;
      }
    },
    set(k, v, s) {
      try {
        (s ? sessionStorage : localStorage).setItem(k, v);
      } catch {}
    },
  };
  const here = document.body.dataset.page || "index",
    FLAT = WORKS.flatMap((g) => g.items),
    me = FLAT.find((w) => w.s === here),
    mine = WORKS.find((g) => g.items.includes(me));
  root.classList.add("js");
  const url = (s) => s + ".html",
    still = matchMedia("(prefers-reduced-motion:reduce)").matches,
    smooth = still ? "auto" : "smooth";
  const EO = "cubic-bezier(.22,1,.36,1)",
    page = $(".page"),
    PANEL = '<svg viewBox="0 0 18 18"><rect x="2" y="3" width="14" height="12" rx="2"/><path d="M7 3v12"/></svg>';
  if (store.get("fold") === "1") root.classList.add("fold");

  /* 도면 끼우기: 로고처럼 좌표가 많은 그림은 data 폴더에 따로 두고, HTML에는 자리(data-draw)만 남깁니다 */
  if (window.DRAW)
    $$("[data-draw]").forEach((e) => {
      const h = DRAW[e.dataset.draw];
      if (h) e.outerHTML = h;
    });

  /* 손 뼈대: 관절 21개. 주먹(HF)과 편 손(HO) 사이를 손가락마다 따로 잇습니다. HTML에는 <i data-hand="open">처럼 적습니다 */
  const HO = [
    [0, 0],
    [-33, -17],
    [-63, -43],
    [-86, -72],
    [-103, -99],
    [-34, -97],
    [-46, -147],
    [-53, -179],
    [-59, -207],
    [-7, -104],
    [-9, -161],
    [-10, -196],
    [-11, -227],
    [19, -99],
    [27, -150],
    [32, -182],
    [36, -211],
    [43, -86],
    [58, -124],
    [67, -148],
    [75, -170],
  ];
  const HF = [
    [0, 0],
    [-32, -18],
    [-54, -46],
    [-46, -72],
    [-20, -80],
    [-34, -97],
    [-40, -119],
    [-33, -88],
    [-28, -66],
    [-7, -104],
    [-8, -128],
    [-6, -94],
    [-5, -70],
    [19, -99],
    [22, -121],
    [19, -89],
    [17, -67],
    [43, -86],
    [48, -104],
    [41, -77],
    [37, -59],
  ];
  const POSE = { open: [1, 1, 1, 1, 1], fist: [0, 0, 0, 0, 0], v: [0, 1, 1, 0, 0], point: [0, 1, 0, 0, 0], rock: [0, 1, 0, 0, 1] };
  const joints = (v) =>
    HO.map((o, i) => {
      if (!i) return [0, 0];
      const e = v[(i - 1) >> 2];
      return [HF[i][0] + (o[0] - HF[i][0]) * e, HF[i][1] + (o[1] - HF[i][1]) * e];
    });
  const BONE = [
      [5, 9, 13, 17],
      [0, 1, 2, 3, 4],
      [0, 5, 6, 7, 8],
      [0, 9, 10, 11, 12],
      [0, 13, 14, 15, 16],
      [0, 17, 18, 19, 20],
    ],
    bone = (p, b) => "M" + b.map((i) => p[i][0].toFixed(1) + " " + p[i][1].toFixed(1)).join("L");
  const setHand = (svg, v) => {
    const p = joints(v);
    $$("path", svg).forEach((e, i) => e.setAttribute("d", bone(p, BONE[i])));
    $$("circle", svg).forEach((e, i) => {
      e.setAttribute("cx", p[i][0].toFixed(1));
      e.setAttribute("cy", p[i][1].toFixed(1));
    });
  };
  $$("[data-hand]").forEach((e) => {
    const s = el(
      `<svg class="hand" viewBox="-124 -242 224 262" aria-hidden="true">${BONE.map((b, i) => `<path${i ? "" : ' class="pm"'}/>`).join("")}${HO.map((o, i) => `<circle${i && i % 4 === 0 ? ' class="t" r="5"' : ' r="3"'}/>`).join("")}</svg>`,
    );
    setHand(s, POSE[e.dataset.hand]);
    e.replaceWith(s);
  });

  /* 문서 높이와 구역 위치는 크기가 바뀔 때만 다시 잽니다. 스크롤 중에는 저장한 값을 씁니다 */
  let docH = 0,
    sq = 0;
  const onSize = [],
    size = () => {
      docH = root.scrollHeight;
      onSize.forEach((f) => f());
    },
    later = () => {
      sq =
        sq ||
        requestAnimationFrame(() => {
          sq = 0;
          size();
        });
    };
  new ResizeObserver(later).observe(page);
  addEventListener("resize", later);

  /* 스프링: 지금 위치와 속도에서 이어서 움직입니다. 도중에 다시 잡을 수 있습니다 */
  const spring = (from, to, vel, resp, damp, cb, end) => {
    let x = from - to,
      v = vel,
      raf,
      prev = performance.now();
    const w = (2 * Math.PI) / resp,
      f = (t) => {
        let dt = Math.min(0.05, (t - prev) / 1000);
        prev = t;
        for (; dt > 0; dt -= 0.004) {
          const h = Math.min(0.004, dt);
          v += (-w * w * x - 2 * damp * w * v) * h;
          x += v * h;
        }
        if (Math.abs(x) < 0.3 && Math.abs(v) < 4) {
          cb(to);
          end && end();
          return;
        }
        cb(to + x);
        raf = requestAnimationFrame(f);
      };
    raf = requestAnimationFrame(f);
    return () => cancelAnimationFrame(raf);
  };
  const soft = (o, d) => (o * d * 0.55) / (d + 0.55 * Math.abs(o)),
    throwTo = (v) => ((v / 1000) * 0.998) / 0.002;

  /* 로고, img/logo.svg */
  const LOGO = '<svg class="jhm" viewBox="0 0 168 128" aria-hidden="true"><path d="M50.5 20L39.4 90C35.9 112 24.3 122 14.3 122C6.3 122 3.3 116 6.5 108C12.7 94 42.6 82 59.5 64C74 48 82.6 32 84.5 20C85.7 12 82.4 8 78.4 8C71.4 8 66.8 18 64.2 34L55.7 88C58.2 72 70.4 58 79.4 58C86.4 58 87.5 64 86.4 71L83.7 88C86.2 72 98.4 58 107.4 58C114.4 58 115.5 64 114.4 71L111.7 88C114.2 72 126.4 58 135.4 58C142.4 58 143.5 64 142.4 71L141.1 79C140 86 143.5 89 148.7 88C153.9 87 158.5 83 162.3 78"/></svg><span class="jhm-t"><b>장훈민</b><em>Designing What Remains</em></span>';
  /* 메뉴 */
  const item = (h, n, on) => `<a class="n1 ${on ? "on" : ""}" href="${h}" ${on ? 'aria-current="page"' : ""}>${n}</a>`;
  document.body.prepend(
    el('<div class="shade"></div>'),
    el(`<div class="mtop"><a href="index.html" aria-label="장훈민, Designing What Remains">${LOGO}</a><button id="menu" type="button" aria-label="메뉴" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6.5h18M3 12h18M3 17.5h18"/></svg></button></div>`),
    el(`<aside class="side" aria-label="메뉴"><a class="brand" href="index.html" aria-label="장훈민, Designing What Remains">${LOGO}</a><button class="ft" aria-label="메뉴 접기" title="메뉴 접기">${PANEL}</button><button class="mx" type="button" aria-label="메뉴 닫기"><svg viewBox="0 0 18 18" aria-hidden="true"><path d="m4.5 4.5 9 9M13.5 4.5l-9 9"/></svg></button>
<div class="theme" role="group" aria-label="화면 밝기"><button data-t="light" aria-label="Light" title="Light"><svg viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="3"/><path d="M9 1.8v1.7M9 14.5v1.7M1.8 9h1.7M14.5 9h1.7M3.9 3.9l1.2 1.2M12.9 12.9l1.2 1.2M3.9 14.1l1.2-1.2M12.9 5.1l1.2-1.2"/></svg></button><button data-t="dark" aria-label="Dark" title="Dark"><svg viewBox="0 0 18 18" aria-hidden="true"><path d="M14.8 10.8A6.3 6.3 0 0 1 7.2 3.2a6.3 6.3 0 1 0 7.6 7.6Z"/></svg></button></div>
<label class="search"><input id="q" placeholder="Search" aria-label="Search, 작업 찾기" autocomplete="off" enterkeyhint="go"><kbd>/</kbd></label>
<nav class="nav">${item("profile.html", "Profile", here === "profile")}${WORKS.map((g) => `<div class="gr"><button class="n1 ${g === mine ? "on" : ""}" aria-expanded="${g === mine}">${g.g}<svg class="chv" viewBox="0 0 18 18" aria-hidden="true"><path d="m6.5 4.5 4.5 4.5-4.5 4.5"/></svg></button><div class="sub ${g === mine ? "open" : ""}">${g.items.map((w) => `<a class="n2 ${w === me ? "on" : ""}" href="${url(w.s)}" ${w === me ? 'aria-current="page"' : ""} data-q="${[w.n, w.d, w.m, w.s, w.k, g.k].join(" ").toLowerCase()}">${w.n}</a>`).join("")}</div></div>`).join("")}
${item("index.html#contact", "Contact", false)}<p class="nq" role="status" hidden>찾는 작업이 없습니다. 로고, 웹사이트, 앱처럼 짧은 낱말로 찾아보세요.</p></nav>
</aside>`),
  );
  /* 키보드로 메뉴를 건너뛰고 본문으로 갑니다 */
  {
    const a = el('<button class="skip" type="button">본문으로 건너뛰기</button>');
    page.tabIndex = -1;
    a.onclick = () => page.focus();
    document.body.prepend(a);
  }
  document.body.append(el(`<button class="op" aria-label="메뉴 펼치기" title="메뉴 펼치기">${PANEL}</button>`));
  const fold = (v) => {
    root.classList.toggle("fold", v);
    store.set("fold", v ? "1" : "0");
  };
  $(".ft").onclick = () => {
    fold(true);
    $(".op").focus({ preventScroll: true });
  };
  $(".op").onclick = () => {
    fold(false);
    $(".ft").focus({ preventScroll: true });
  };
  document.body.append(el('<div id="toast" role="status"></div>'));
  /* 뒤로 가기: 메뉴나 큰 이미지가 열려 있으면 페이지를 떠나지 않고 그것부터 닫습니다 */
  let layer = null,
    backing = false,
    then = null;
  const hold = (close) => {
      if (/^embed/.test(window.name) || layer) return;
      layer = close;
      /* 닫을 때 브라우저가 예전 스크롤 위치로 되돌리지 않게 합니다 */
      history.scrollRestoration = "manual";
      history.pushState({ layer: 1 }, "");
    },
    release = () => {
      if (!layer) return;
      layer = null;
      backing = true;
      history.back();
    },
    /* 닫으면서 되돌린 기록이 정리된 다음에 실행합니다 */
    settled = (f) => (backing ? (then = f) : f());
  addEventListener("popstate", () => {
    if (backing || layer) requestAnimationFrame(() => (history.scrollRestoration = "auto"));
    if (backing) {
      backing = false;
      const f = then;
      then = null;
      if (f) requestAnimationFrame(f);
      return;
    }
    if (layer) {
      const f = layer;
      layer = null;
      f();
    }
  });
  const menu = (v) => {
    if (v === root.classList.contains("menu")) return;
    if (v) hold(() => menu(false));
    else release();
    root.classList.toggle("menu", v);
    $("#menu").setAttribute("aria-expanded", v);
    /* 열려 있는 동안 뒤쪽 본문은 초점을 받지 않습니다 */
    [page, $(".mtop"), $(".dock")].forEach((e) => e && (e.inert = v));
    if (v) $(".mx").focus({ preventScroll: true });
    else if ($(".side").contains(document.activeElement)) $("#menu").focus({ preventScroll: true });
  };
  matchMedia("(min-width: 901px)").addEventListener("change", (e) => e.matches && menu(false));
  $(".mx").onclick = () => menu(false);
  $("#menu").onclick = () => menu(true);
  $(".shade").onclick = () => menu(false);
  /* 휴대폰 메뉴는 오른쪽으로 끌어서 닫습니다. 손가락 속도를 이어받습니다 */
  {
    const s = $(".side"),
      sh = $(".shade");
    let g = null,
      x = 0,
      H = [],
      on = false,
      y0 = 0;
    const set = (n) => {
        x = n;
        s.style.transform = `translateX(${n}px)`;
        sh.style.opacity = Math.max(0, 1 - n / s.offsetWidth);
      },
      clear = () => {
        s.style.cssText = "";
        sh.style.cssText = "";
      };
    s.addEventListener(
      "touchstart",
      (e) => {
        if (!root.classList.contains("menu")) return;
        const t = e.touches[0];
        g = t.clientX;
        y0 = t.clientY;
        on = false;
        H = [[e.timeStamp, t.clientX]];
      },
      { passive: true },
    );
    s.addEventListener(
      "touchmove",
      (e) => {
        if (g === null) return;
        const t = e.touches[0],
          dx = t.clientX - g,
          dy = t.clientY - y0;
        if (!on) {
          if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
            g = null;
            return;
          }
          if (Math.abs(dx) < 10) return;
          on = true;
          g = t.clientX;
          s.style.transition = "none";
        }
        H.push([e.timeStamp, t.clientX]);
        H = H.filter((h) => e.timeStamp - h[0] < 90);
        const n = t.clientX - g;
        set(n < 0 ? soft(n, s.offsetWidth) : n);
      },
      { passive: true },
    );
    const up = () => {
      if (g === null) return;
      g = null;
      if (!on) return;
      const a = H[0],
        z = H[H.length - 1],
        v = z[0] > a[0] ? ((z[1] - a[1]) / (z[0] - a[0])) * 1000 : 0,
        W = s.offsetWidth,
        out = x + throwTo(v) * 0.35 > W / 2;
      if (still) {
        clear();
        if (out) menu(false);
        return;
      }
      spring(x, out ? W : 0, v, 0.3, 1, set, () => {
        if (out) menu(false);
        requestAnimationFrame(clear);
      });
    };
    s.addEventListener("touchend", up);
    s.addEventListener("touchcancel", up);
  }
  $$(".gr>button").forEach(
    (b) =>
      (b.onclick = () => {
        const o = b.nextElementSibling.classList.toggle("open");
        b.setAttribute("aria-expanded", o);
      }),
  );
  /* 밝기: 고른 값(want)을 기준으로 바꿉니다. 빠르게 여러 번 눌러도 마지막에 고른 값으로 끝납니다 */
  const TK = "portfolio-theme-v2",
    bar0 = document.head.appendChild(Object.assign(document.createElement("meta"), { name: "theme-color" }));
  let want = root.classList.contains("dark-mode"),
    turn = 0;
  const paint = () => {
    root.classList.toggle("dark-mode", want);
    bar0.content = want ? "#101114" : "#ffffff";
    $$(".theme button").forEach((b) => b.setAttribute("aria-pressed", (b.dataset.t === "dark") === want));
    root.dispatchEvent(new Event("theme"));
  };
  const theme = async (dk, fade) => {
    if (dk === want) return;
    want = dk;
    const me = ++turn;
    if (ready.box && !going) {
      ready.box.remove();
      ready = {};
    } /* 미리 불러 둔 다음 페이지는 밝기가 달라 다시 불러옵니다 */
    const im = $$(".hero2>img");
    if (im.length) await Promise.race([Promise.all(im.map((i) => i.decode().catch(() => 0))), new Promise((r) => setTimeout(r, 300))]);
    if (me !== turn) return;
    if (!fade) {
      root.classList.add("theme-swap");
      paint();
      void root.offsetWidth;
      root.classList.remove("theme-swap");
      return;
    }
    if (!document.startViewTransition) {
      root.classList.add("theme-fade");
      paint();
      setTimeout(() => {
        if (me === turn) root.classList.remove("theme-fade");
      }, 450);
      return;
    }
    root.classList.add("theme-swap");
    const t = document.startViewTransition(paint);
    t.ready.catch(() => {});
    await t.finished.catch(() => {});
    if (me === turn) root.classList.remove("theme-swap");
  };
  $$(".theme button").forEach(
    (b) =>
      (b.onclick = () => {
        store.set(TK, b.dataset.t);
        theme(b.dataset.t === "dark", true);
      }),
  );
  /* 다른 창에서 바꾸거나 뒤로 가기로 돌아왔을 때도 저장된 밝기에 맞춥니다 */
  addEventListener("storage", (e) => {
    if (e.key === TK) theme(e.newValue === "dark", true);
  });
  addEventListener("pageshow", (e) => {
    if (e.persisted) theme(store.get(TK) === "dark", false);
  });
  $("#q").oninput = (e) => {
    const v = e.target.value.trim().toLowerCase(),
      q = v.replace(/\s+/g, ""),
      ws = v.split(/\s+/);
    $$(".toc").forEach((t) => (t.style.display = q ? "none" : ""));
    $$(".gr").forEach((g) => {
      let hit = 0;
      $$(".n2", g).forEach((a) => {
        const h = !q || a.dataset.q.replace(/\s+/g, "").includes(q) || ws.every((w) => a.dataset.q.includes(w));
        a.style.display = h ? "" : "none";
        hit += h;
      });
      g.style.display = hit ? "" : "none";
      $(".sub", g).classList.toggle("open", q ? hit > 0 : $("button", g).getAttribute("aria-expanded") === "true");
    });
    $(".nq").hidden = !q || $$(".nav .n2").some((a) => a.style.display !== "none");
  };
  /* 엔터를 누르면 처음 찾은 작업으로 갑니다 */
  $("#q").onkeydown = (e) => {
    const a = e.key === "Enter" && !e.isComposing && e.target.value.trim() && $$(".nav .n2").find((x) => x.style.display !== "none");
    if (a) a.click();
  };
  const cur = $(".n2.on");
  if (cur) {
    const n = $(".nav");
    n.scrollTop = 0;
  }

  /* 페이지 넘김: 다음 페이지가 아래에서 밀고 올라옵니다. 이전으로 가면 반대로 움직입니다 */
  const embed = /^embed/.test(window.name);
  let going = false,
    ready = {};
  const frame = (href) => {
    if (ready.href === href) return ready;
    if (ready.box) ready.box.remove();
    const box = el('<div class="push" aria-hidden="true"></div>'),
      f = document.createElement("iframe");
    f.name = "embed " + root.className.replace(/\b(menu|has-dock)\b/g, "").trim();
    f.tabIndex = -1;
    box.style.setProperty("--from", "110%");
    box.append(f);
    const p = new Promise((r) => {
      f.onload = () => r(true);
      setTimeout(() => r(false), 900);
    });
    f.src = href;
    document.body.append(box);
    return (ready = { href, box, p });
  };
  const go = async (href, d) => {
    if (going || embed) return;
    going = true;
    /* 열린 메뉴에서 이동할 때는 메뉴 기록을 새 페이지로 바꿔, 뒤로 가기 한 번에 이 페이지로 돌아옵니다 */
    const swap = !!layer,
      leave = () => (swap ? location.replace(href) : (location.href = href));
    layer = null;
    if (still) {
      leave();
      return;
    }
    menu(false);
    const t = frame(href);
    if (!(await t.p)) {
      leave();
      return;
    }
    const o = { duration: 680, easing: "cubic-bezier(.7,0,.2,1)", fill: "forwards" },
      dk = $(".dock");
    if (dk) dk.classList.add("off");
    page.animate([{ transform: "none" }, { transform: `translateY(${-d * innerHeight}px)` }], o);
    t.box.animate([{ transform: `translateY(${d * 100}%)` }, { transform: "none" }], o).onfinish = () => {
      /* 새 페이지가 다 덮은 뒤 밀어 둔 화면을 제자리에 돌려놓아야, 뒤로 왔을 때 보던 위치가 맞습니다 */
      page.getAnimations().forEach((a) => a.cancel());
      requestAnimationFrame(() => requestAnimationFrame(leave));
    };
  };
  addEventListener("pageshow", (e) => {
    if (e.persisted) {
      going = false;
      page.getAnimations().forEach((a) => a.cancel());
      if (ready.box) ready.box.remove();
      ready = {};
    }
  });
  const k = FLAT.indexOf(me),
    pv = FLAT[k - 1],
    nx = FLAT[k + 1] || FLAT[0];
  const rank = (h) => {
    const n = h.split("#")[0].replace(".html", ""),
      i = FLAT.findIndex((w) => w.s === n);
    return n === "index" ? -1 : n === "profile" ? -0.5 : i;
  };
  const GRID = '<svg viewBox="0 0 18 18"><path d="M3.5 3.5h4v4h-4zM10.5 3.5h4v4h-4zM3.5 10.5h4v4h-4zM10.5 10.5h4v4h-4z"/></svg>';
  if (me) {
    /* 목록으로 돌아가면 보던 분야가 열리고, 보던 작업이 화면에 들어옵니다 */
    if (!embed) {
      store.set("work-last", me.s, 1);
    }
    const L = '<svg viewBox="0 0 18 18"><path d="M11 4 6 9l5 5"/></svg>',
      R = '<svg viewBox="0 0 18 18"><path d="m7 4 5 5-5 5"/></svg>',
      f = (w, s, t) => (w ? `<a href="${url(w.s)}" aria-label="${t} 작업, ${w.n}" title="${w.n}">${s}</a>` : `<i>${s}</i>`);
    const dock = el(`<nav class="dock" aria-label="작업 이동">${f(pv, L, "이전")}<a class="ls" href="index.html#work" aria-label="${mine.g} ${me.n}, 작업 목록으로 돌아가기" title="목록으로">${GRID}<span>${mine.g}</span><b>${me.n}</b></a>${f(nx, R, "다음")}</nav>`);
    /* 처음에는 본문을 가리지 않게 숨어 있다가, 위로 올리거나 끝에 닿으면 나옵니다 */
    dock.classList.add("off");
    document.body.append(dock);
    root.classList.add("has-dock");
    let ly = scrollY;
    /* 영상이 재생 중이거나 조작 단추가 막대 자리에 걸리면 막대를 숨깁니다 */
    const film = $(".film video"),
      cover = () => {
        if (!film) return false;
        const b = film.getBoundingClientRect();
        return b.top < innerHeight && b.bottom > 0 && (!film.paused || b.bottom > innerHeight - 110);
      };
    if (film) film.addEventListener("play", () => dock.classList.add("off"));
    addEventListener(
      "scroll",
      () => {
        const y = scrollY,
          end = y + innerHeight > docH - 160;
        if (Math.abs(y - ly) > 6 || end) {
          dock.classList.toggle("off", cover() || (!end && (y > ly || y < 300)));
          ly = y;
        }
      },
      { passive: true },
    );
  }
  /* 가리키거나 누르기 시작한 페이지를 미리 받아 둡니다 */
  {
    const got = new Set();
    let t = 0;
    const pre = (e) => {
      const a = e.target.closest && e.target.closest("a[href]"),
        h = a && a.getAttribute("href").split("#")[0];
      clearTimeout(t);
      if (!h || !/^[\w-]+\.html$/.test(h) || got.has(h) || embed) return;
      t = setTimeout(
        () => {
          got.add(h);
          document.head.append(Object.assign(document.createElement("link"), { rel: "prefetch", href: h }));
        },
        e.type === "touchstart" ? 0 : 80,
      );
    };
    document.addEventListener("pointerover", pre, { passive: true });
    document.addEventListener("touchstart", pre, { passive: true });
  }
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      menu(false);
      if (e.target.matches("input")) e.target.blur();
    }
    if (e.target.matches("input") || e.ctrlKey || e.metaKey || e.altKey || $("dialog[open]")) return;
    if (e.key === "/") {
      e.preventDefault();
      fold(false);
      $("#q").focus();
      return;
    }
  });
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a) return;
    const h = a.getAttribute("href");
    if (h[0] === "#" || (here === "index" && h.startsWith("index.html"))) {
      const t = h.includes("#") ? document.getElementById(h.split("#")[1]) : null;
      e.preventDefault();
      menu(false);
      settled(() => (t ? t.scrollIntoView({ behavior: smooth }) : scrollTo({ top: 0, behavior: smooth })));
      return;
    }
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || e.button || a.target || !/^[\w-]+\.html/.test(h)) return;
    e.preventDefault();
    go(h, rank(h) < rank(here) ? -1 : 1);
  });
  /* 본문 목차 */
  if (cur && me) {
    const T = [...$$(".sec h2"), ...$$(".more>summary")].map((h, i) => {
      const s = h.closest(".sec,.more");
      s.id = s.id || "s" + i;
      const a = el(`<a class="n3" href="#${s.id}">${h.firstChild.textContent}</a>`);
      if (s.matches("details")) a.addEventListener("click", () => {
          /* 펼치는 움직임 없이 바로 열어야 스크롤이 제자리에 멈춥니다 */
          s.classList.add("now");
          s.open = true;
          setTimeout(() => s.classList.remove("now"), 900);
        });
      return [s, a];
    });
    const toc = el(`<div class="toc"><b>${me.n}</b></div>`);
    toc.append(...T.map((t) => t[1]));
    $(".nav").prepend(toc);
    let q = 0,
      Y = [],
      was = null;
    const mark = () => {
      q = 0;
      const y = scrollY;
      let on = null;
      T.forEach((t, i) => {
        if (Y[i] < y + innerHeight * 0.4) on = t;
      });
      if (y + innerHeight >= docH - 4) on = T[T.length - 1];
      if (on === was) return;
      if (was) was[1].classList.remove("on");
      if (on) on[1].classList.add("on");
      was = on;
    };
    onSize.push(() => {
      Y = T.map((t) => t[0].getBoundingClientRect().top + scrollY);
      mark();
    });
    addEventListener(
      "scroll",
      () => {
        q = q || requestAnimationFrame(mark);
      },
      { passive: true },
    );
  }

  /* 첫 페이지 작업 목록: 분류마다 한 묶음. Show와 Hide로 여닫고, 연 상태는 창을 닫을 때까지 기억합니다 */
  const groups = $("#groups");
  if (groups) {
    const last = store.get("work-last", 1),
      seen = (store.get("home-open", 1) || "").split(",");
    groups.innerHTML = WORKS.map(
      (g, k) =>
        `<div class="work__group-header"><h2 class="section__title">${g.g}</h2><button class="section-toggle__btn" type="button" aria-expanded="false" aria-controls="work-${k}" aria-label="${g.g}"><span>Show</span><i aria-hidden="true">▼</i></button></div><div class="section-toggle__body" id="work-${k}"><div><div class="proj-row">${g.items
          .map(
            (w) =>
              `<a href="${url(w.s)}" class="proj"><div class="proj__image"><img src="${w.i}" alt="${w.n}" width="1200" height="675" decoding="async"></div><div class="proj__info"><p class="proj__meta">${w.m}</p><h3 class="proj__title">${w.n}</h3><p class="proj__desc">${w.d}</p></div></a>`,
          )
          .join("")}</div></div></div>`,
    ).join("");
    const T = $$(".section-toggle__btn"),
      set = (b, on) => {
        b.setAttribute("aria-expanded", on);
        $("span", b).textContent = on ? "Hide" : "Show";
        document.getElementById(b.getAttribute("aria-controls")).classList.toggle("open", on);
      };
    T.forEach((b) => {
      const id = b.getAttribute("aria-controls"),
        back = location.hash === "#work" && last && $(`#${id} .proj[href="${url(last)}"]`);
      if (seen.includes(id) || back) set(b, true);
      b.onclick = () => {
        set(b, b.getAttribute("aria-expanded") !== "true");
        store.set("home-open", T.filter((t) => t.getAttribute("aria-expanded") === "true").map((t) => t.getAttribute("aria-controls")).join(","), 1);
      };
    });
  }
  if (location.hash && here === "index") {
    const nav = performance.getEntriesByType("navigation")[0],
      t = document.getElementById(location.hash.slice(1)),
      last = store.get("work-last", 1),
      card = location.hash === "#work" && last && $(`.proj[href="${url(last)}"]`);
    /* 뒤로 가기와 새로고침은 브라우저가 기억한 위치를 그대로 씁니다 */
    if (t && (embed || !nav || nav.type === "navigate"))
      requestAnimationFrame(() => {
        t.scrollIntoView();
        if (card && card.getBoundingClientRect().bottom > innerHeight - 24) card.scrollIntoView({ block: "center" });
      });
  }

  /* 모든 페이지 맨 아래에 이메일을 둡니다 */
  $$(".foot").forEach((f) => {
    if (!$('a[href^="mailto:"]', f)) f.lastElementChild.before(el('<a href="mailto:wkdgnsals12@gmail.com">wkdgnsals12@gmail.com</a>'));
  });

  /* 복사, 확대 */
  let tt;
  const toast = (m) => {
    const t = $("#toast");
    t.textContent = m;
    t.classList.add("on");
    clearTimeout(tt);
    tt = setTimeout(() => t.classList.remove("on"), 1700);
  };
  async function copy(s) {
    let ok = false;
    try {
      await navigator.clipboard.writeText(s);
      ok = true;
    } catch {
      const a = document.createElement("textarea");
      a.value = s;
      a.style.cssText = "position:fixed;opacity:0";
      document.body.append(a);
      a.select();
      try {
        ok = document.execCommand("copy");
      } catch {}
      a.remove();
    }
    toast(ok ? s + " 복사했습니다" : "복사하지 못했습니다");
  }
  $$("[data-copy]").forEach((b) => (b.onclick = () => copy(b.dataset.copy)));
  $$(".shot").forEach(
    (b) =>
      (b.onclick = async () => {
        const S = $$(".shot").filter((s) => s.offsetParent);
        let k = S.indexOf(b),
          i = $("img", b);
        const X = (c, t, p) => `<button class="${c}" type="button" aria-label="${t}" title="${t}"><svg viewBox="0 0 18 18"><path d="${p}"/></svg></button>`,
          d = el(
            `<dialog class="zoom" aria-label="이미지 크게 보기">${X("zx", "닫기", "m4.5 4.5 9 9M13.5 4.5l-9 9")}<p class="zt">사진을 누르면 커집니다</p><p class="vh" aria-live="polite"></p>${S.length > 1 ? X("zp", "이전 이미지", "M11 4 6 9l5 5") + X("zn", "다음 이미지", "m7 4 5 5-5 5") : ""}</dialog>`,
          ),
          m = new Image();
        m.src = b.dataset.full || i.src;
        m.alt = i.alt;
        m.draggable = false;
        try {
          await m.decode();
        } catch {}
        if ($("dialog")) return;
        d.prepend(m);
        document.body.append(d);
        d.showModal();
        d.focus();
        const fit = () => {
          const a = i.getBoundingClientRect(),
            t = m.style.transform;
          m.style.transform = "none";
          const z = m.getBoundingClientRect();
          m.style.transform = t;
          const s = Math.min(a.width / z.width, a.height / z.height);
          return `translate(${a.x + a.width / 2 - z.x - z.width / 2}px,${a.y + a.height / 2 - z.y - z.height / 2}px) scale(${s})`;
        };
        const born = performance.now();
        let end = false,
          y = 0,
          halt = null,
          H = [],
          g = null,
          moved = false,
          side = 0,
          Z = 1,
          px = 0,
          py = 0,
          two = null;
        /* 휴대폰: 사진을 누르거나 두 손가락으로 벌리면 커지고, 커진 사진은 끌어서 둘러봅니다 */
        const F = new Map(),
          at = () => {
            const t = m.style.transform;
            m.style.transform = "none";
            const r = m.getBoundingClientRect();
            m.style.transform = t;
            return r;
          },
          look = () => {
            const r = at(),
              x = Math.max(0, (r.width * Z - innerWidth) / 2),
              y = Math.max(0, (r.height * Z - innerHeight) / 2);
            px = Math.max(-x, Math.min(x, px));
            py = Math.max(-y, Math.min(y, py));
            m.style.transform = Z > 1 ? `translate(${px}px,${py}px) scale(${Z})` : "";
            d.classList.toggle("in", Z > 1);
          },
          zoom = (z, cx, cy, ms) => {
            const r = at(),
              ox = cx - r.x - r.width / 2,
              oy = cy - r.y - r.height / 2,
              was = getComputedStyle(m).transform;
            px = ox - ((ox - px) * z) / Z;
            py = oy - ((oy - py) * z) / Z;
            Z = z;
            look();
            if (ms && !still) m.animate([{ transform: was }, { transform: m.style.transform || "none" }], { duration: ms, easing: EO });
          },
          pair = () => {
            const [a, b] = [...F.values()];
            return { d: Math.hypot(a[0] - b[0], a[1] - b[1]), x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2 };
          };
        const set = (n) => {
          y = n;
          m.style.transform = `translateY(${n}px) scale(${1 - Math.min(0.18, Math.abs(n) / 2600)})`;
          d.style.setProperty("--o", Math.max(0, 1 - Math.abs(n) / 520));
        };
        if (!still) m.animate([{ transform: fit() }, { transform: "none" }], { duration: 420, easing: EO });
        const close = () => {
          if (end) return;
          end = true;
          release();
          halt && halt();
          if (still) {
            d.close();
            return;
          }
          const now = getComputedStyle(m).transform;
          m.getAnimations().forEach((a) => a.cancel());
          m.animate([{ transform: now }, { transform: fit() }], { duration: 300, easing: "cubic-bezier(.3,0,.1,1)", fill: "forwards" }).onfinish =
            () => d.close();
          d.style.setProperty("--o", 0);
        };
        hold(close);
        /* 앞뒤 이미지: 넘긴 이미지의 자리로 뒤쪽 화면도 따라가서, 닫으면 그 자리로 돌아갑니다 */
        let turning = 0;
        const step = async (n) => {
          if (end || S.length < 2) return;
          const me = ++turning;
          k = (k + n + S.length) % S.length;
          const nb = S[k],
            ni = $("img", nb),
            im = new Image();
          im.src = nb.dataset.full || ni.src;
          try {
            await im.decode();
          } catch {}
          if (me !== turning || end) return;
          halt && halt();
          i = ni;
          m.getAnimations().forEach((a) => a.cancel());
          m.src = im.src;
          m.alt = ni.alt;
          $(".vh", d).textContent = `${ni.alt}, ${S.length}장 중 ${k + 1}번째`;
          Z = 1;
          px = py = 0;
          look();
          set(0);
          m.style.transform = "";
          const r = nb.getBoundingClientRect();
          if (r.top < 0 || r.bottom > innerHeight) nb.scrollIntoView({ block: "center", behavior: "instant" });
          m.animate(still ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 0, transform: `translateX(${n * 36}px)` }, { opacity: 1, transform: "none" }], { duration: still ? 160 : 320, easing: EO });
        };
        $(".zx", d).onclick = close;
        if (S.length > 1) {
          $(".zp", d).onclick = () => step(-1);
          $(".zn", d).onclick = () => step(1);
        }
        d.onkeydown = (e) => {
          if (e.key === "ArrowRight") step(1);
          else if (e.key === "ArrowLeft") step(-1);
          else if (/^(Page|Home|End|ArrowUp|ArrowDown)/.test(e.key) || (e.key === " " && !e.target.matches("button"))) e.preventDefault();
        };
        /* 뒤쪽 화면이 따라 움직이지 않게 합니다 */
        d.addEventListener("wheel", (e) => e.ctrlKey || e.preventDefault(), { passive: false });
        d.onpointerdown = (e) => {
          if (e.button || end || e.target.closest("button")) return;
          halt && halt();
          if (e.pointerType === "touch") {
            F.set(e.pointerId, [e.clientX, e.clientY]);
            if (F.size === 2) {
              m.getAnimations().forEach((a) => a.cancel());
              set(0);
              look();
              two = { ...pair(), z: Z };
              g = null;
              d.setPointerCapture(e.pointerId);
              return;
            }
          }
          g = e.clientY - y;
          moved = false;
          side = 0;
          H = [[e.timeStamp, e.clientY, e.clientX]];
          d.setPointerCapture(e.pointerId);
        };
        d.onpointermove = (e) => {
          const o = F.get(e.pointerId);
          if (o) F.set(e.pointerId, [e.clientX, e.clientY]);
          if (two) {
            if (F.size < 2) return;
            const q = pair();
            px += q.x - two.x;
            py += q.y - two.y;
            two.x = q.x;
            two.y = q.y;
            zoom(Math.max(1, Math.min(4, (two.z * q.d) / two.d)), q.x, q.y);
            return;
          }
          if (Z > 1 && o) {
            if (!moved && Math.hypot(e.clientX - H[0][2], e.clientY - H[0][1]) < 8) return;
            if (!moved) m.getAnimations().forEach((a) => a.cancel());
            moved = true;
            px += e.clientX - o[0];
            py += e.clientY - o[1];
            look();
            return;
          }
          if (g === null) return;
          const n = e.clientY - g;
          /* 옆으로 밀면 앞뒤 이미지로 넘어갑니다 */
          if (o && !moved) {
            const dx = e.clientX - H[0][2];
            if (side || (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(e.clientY - H[0][1]))) {
              side = dx || 1;
              return;
            }
          }
          if (!moved && Math.abs(e.clientY - H[0][1]) < 10) return;
          if (!moved) {
            moved = true;
            m.getAnimations().forEach((a) => a.cancel());
          }
          H.push([e.timeStamp, e.clientY]);
          H = H.filter((h) => e.timeStamp - h[0] < 90);
          set(n);
        };
        d.onpointerup = d.onpointercancel = (e) => {
          const touch = F.delete(e.pointerId);
          if (two) {
            if (!F.size) {
              two = null;
              if (Z < 1.08) zoom(1, innerWidth / 2, innerHeight / 2, 200);
            }
            g = null;
            return;
          }
          if (side) {
            const n = side;
            side = 0;
            g = null;
            if (e.type === "pointerup" && Math.abs(n) > 40) step(n < 0 ? 1 : -1);
            return;
          }
          if (Z > 1 && touch) {
            g = null;
            if (!moved && e.type === "pointerup") zoom(1, innerWidth / 2, innerHeight / 2, 280);
            return;
          }
          if (touch && !moved && e.type === "pointerup" && g !== null) {
            const r = at();
            if (e.clientX > r.x && e.clientX < r.right && e.clientY > r.y && e.clientY < r.bottom) {
              g = null;
              m.getAnimations().forEach((a) => a.cancel());
              zoom(2.5, e.clientX, e.clientY, 280);
              return;
            }
          }
          if (g === null) return;
          g = null;
          if (!moved) {
            if (e.type === "pointerup" && performance.now() - born > 400) close();
            return;
          }
          const a = H[0],
            z = H[H.length - 1],
            v = z[0] > a[0] ? ((z[1] - a[1]) / (z[0] - a[0])) * 1000 : 0;
          if (Math.abs(y + throwTo(v) * 0.35) > 170) close();
          else halt = spring(y, 0, v, 0.35, 0.85, set);
        };
        d.oncancel = (e) => {
          e.preventDefault();
          close();
        };
        d.onclose = () => {
          halt && halt();
          d.remove();
          S[k].focus({ preventScroll: true });
        };
      }),
  );

  /* 로고 제도: 축, 원, 외곽선, 치수, 설명이 차례로 그려집니다. 막대를 잡으면 그 자리에서 멈추고 손을 따라 앞뒤로 움직입니다 */
  $$("[data-cons]").forEach((c) => {
    const v = $(":scope>svg", c),
      bar = $(".tl input", c),
      rd = $(".rd output", c),
      sg = $(".sg", c),
      fg = $(".fg", v),
      rul = $(".rul", c),
      U = +c.dataset.u,
      W = 1120,
      H = 600,
      OX = 560,
      OY = 306;
    const I = $$("[data-a]", v).map((e) => ({
        e,
        a: +e.dataset.a,
        d: +e.dataset.d,
        l: +(e.dataset.l || 1),
        f: e.classList.contains("fd"),
        o: e.classList.contains("ol"),
        was: -1,
      })),
      ol = I.find((i) => i.o);
    const pens = $$(".pen", v).map((e) => {
      const n = e.dataset.p.split(" ").map((x) => x / 10);
      return { e, h: e.firstChild, l: +e.dataset.l, n, k: n.length / 2 };
    });
    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
      smooth = (t) => t * t * (3 - 2 * t),
      cut = (x, i) => Math.max(0, Math.min(1, (x - i.a) / i.d)),
      step = [
        [0.1, "축"],
        [0.34, "원"],
        [0.74, "외곽선"],
        [0.86, "치수"],
        [1, "의미"],
        [9, "완성"],
      ];
    let p = 1,
      raf = 0,
      prev = 0,
      lab = "",
      k = 1; /* k: 화면 배율. 굵기를 고정한 선은 점선 길이가 화면 기준이라 배율을 곱해야 합니다 */
    const put = (x, all) => {
      p = x;
      for (const i of I) {
        const t = (i.o ? smooth : ease)(cut(x, i));
        if (t === i.was && !(all && !i.f && t && t < 1)) continue;
        i.was = t;
        if (i.f) i.e.style.opacity = t;
        else {
          const s = i.e.style,
            n = i.l * k;
          if (t === 1) s.strokeDasharray = "none";
          else {
            s.strokeDasharray = `${n} ${n * 1.01}`;
            s.strokeDashoffset = (1 - t) * n;
          }
          s.visibility = t ? "" : "hidden";
        }
      }
      const got = ol.was * ol.l;
      for (const q of pens) {
        const u = got / q.l,
          on = u > 0 && u < 1;
        q.e.style.visibility = on ? "visible" : "";
        if (on) {
          const s = u * (q.k - 1),
            i = Math.min(q.k - 2, s | 0),
            f = s - i,
            A = q.n[2 * i],
            B = q.n[2 * i + 1],
            C = q.n[2 * i + 2],
            D = q.n[2 * i + 3];
          q.e.setAttribute("transform", `translate(${(A + (C - A) * f).toFixed(1)} ${(B + (D - B) * f).toFixed(1)})`);
          q.h.setAttribute("transform", `rotate(${(Math.atan2(D - B, C - A) * 57.296).toFixed(1)})`);
        }
      }
      c.classList.toggle("run", x > 0 && x < 1);
      fg.style.transition = x < 1 ? "none" : "";
      fg.style.opacity = x >= 1 ? "" : Math.max(0, Math.min(1, (x - 0.68) / 0.14)) * (c.classList.contains("fill") ? 1 : 0.12);
      const n = step.find((s) => x < s[0])[1];
      if (n !== lab) {
        sg.textContent = lab = n;
        bar.setAttribute("aria-valuetext", n);
      }
    };
    const stop = () => {
        cancelAnimationFrame(raf);
        raf = 0;
      },
      tick = (t) => {
        const n = Math.min(1, p + Math.min(50, t - prev) / 3800);
        prev = t;
        put(n);
        bar.value = n * 1000;
        raf = n < 1 ? requestAnimationFrame(tick) : 0;
      };
    const play = (from) => {
      stop();
      if (still) {
        put(1);
        bar.value = 1000;
        return;
      }
      put(from);
      bar.value = from * 1000;
      prev = performance.now();
      raf = requestAnimationFrame(tick);
    };
    c.play = () => {
      fitk();
      play(0);
    };
    $(".pl", c).onclick = () => play(0);
    bar.addEventListener("pointerdown", () => {
      stop();
      fitk();
    });
    bar.oninput = () => {
      stop();
      put(bar.value / 1000);
    };
    $$(".ct button", c).forEach(
      (b) =>
        (b.onclick = () => {
          const o = b.getAttribute("aria-pressed") !== "true";
          b.setAttribute("aria-pressed", o);
          c.classList.toggle(b.dataset.l, o);
          if (b.dataset.l === "grid") look();
        }),
    );
    /* 보기: 누르고 있으면 누른 자리를 중심으로 확대됩니다. 벡터를 다시 그리므로 선 굵기는 그대로입니다 */
    let z = 1,
      zt = 1,
      fx = OX,
      fy = OY,
      mx = OX,
      my = OY,
      qr = 0,
      was = 0,
      box = null,
      E = null,
      ink = "",
      pap = "";
    const X = $(".cx", v),
      Y = $(".cy", v),
      cg = $$(".cg", v),
      base = () => {
        const r = v.getBoundingClientRect(),
          s = Math.max(r.width / W, r.height / H);
        return { r, s, x: (r.width - W * s) / 2, y: (r.height - H * s) / 2 };
      };
    const rule = () => {
      const b = box || (box = base()),
        D = Math.min(2, devicePixelRatio || 1),
        w = b.r.width,
        h = b.r.height,
        g = rul.getContext("2d");
      if (rul.width !== Math.round(w * D)) {
        rul.width = Math.round(w * D);
        rul.height = Math.round(h * D);
      }
      if (!ink) {
        const s = getComputedStyle(c);
        ink = s.color;
        pap = s.backgroundColor;
      }
      g.setTransform(D, 0, 0, D, 0, 0);
      g.clearRect(0, 0, w, h);
      g.fillStyle = pap;
      g.fillRect(0, 0, w, 16);
      g.fillRect(0, 0, 16, h);
      g.font = "10px 'Pretendard Variable',Pretendard,sans-serif";
      const k = b.s * z,
        vx = fx * (1 - 1 / z),
        vy = fy * (1 - 1 / z),
        sx = (u) => (u - vx) * k + b.x * 1,
        sy = (u) => (u - vy) * k + b.y * 1,
        m = z > 1.7 ? 1 : 5,
        M = z > 1.7 ? 5 : 25;
      g.fillStyle = g.strokeStyle = ink;
      g.lineWidth = 1;
      for (const ax of [0, 1]) {
        const o = ax ? OY : OX,
          S = ax ? sy : sx,
          L = ax ? h : w,
          n0 = Math.ceil((((0 - (ax ? b.y : b.x)) / k + (ax ? vy : vx) - o) * U) / m),
          n1 = Math.floor((((L - (ax ? b.y : b.x)) / k + (ax ? vy : vx) - o) * U) / m);
        g.globalAlpha = 0.45;
        g.beginPath();
        for (let n = n0; n <= n1; n++) {
          const a = Math.round(S(o + (n * m) / U)) + 0.5,
            t = (n * m) % M ? 4 : 9;
          if (a < 16) continue;
          if (ax) {
            g.moveTo(16 - t, a);
            g.lineTo(16, a);
          } else {
            g.moveTo(a, 16 - t);
            g.lineTo(a, 16);
          }
        }
        g.stroke();
        g.globalAlpha = 0.8;
        for (let n = n0; n <= n1; n++)
          if (!((n * m) % M)) {
            const a = S(o + (n * m) / U),
              q = String(ax ? -n * m : n * m);
            if (a < 34 || a > L - 24) continue;
            if (ax) {
              g.save();
              g.translate(9, a - 3);
              g.rotate(-Math.PI / 2);
              g.fillText(q, 0, 0);
              g.restore();
            } else g.fillText(q, a + 3, 9);
          }
        if (c.classList.contains("pt")) {
          g.globalAlpha = 1;
          const a = S(ax ? my : mx);
          g.fillRect(ax ? 0 : a - 0.75, ax ? a - 0.75 : 0, ax ? 16 : 1.5, ax ? 1.5 : 16);
        }
      }
      g.globalAlpha = 0.16;
      g.fillRect(16, 16, w - 16, 1);
      g.fillRect(16, 16, 1, h - 16);
      g.globalAlpha = 1;
    };
    const fitk = () => {
      const n = (box || base()).s * z;
      if (Math.abs(n - k) > 0.001) {
        k = n;
        if (p < 1) put(p, true);
      }
    };
    const draw = (t) => {
        qr = 0;
        const dt = Math.min(50, t - was);
        was = t;
        if (z !== zt) {
          z += (zt - z) * (1 - Math.exp(-dt / (still ? 1 : 70)));
          if (Math.abs(z - zt) < 0.004) z = zt;
          v.setAttribute("viewBox", `${(fx * (1 - 1 / z)).toFixed(2)} ${(fy * (1 - 1 / z)).toFixed(2)} ${(W / z).toFixed(2)} ${(H / z).toFixed(2)}`);
          v.style.setProperty("--iz", (1 / z).toFixed(3));
          fitk();
          c.classList.toggle("zm", z > 1.02);
        }
        if (E) {
          const b = box,
            x = (E.clientX - b.r.left - b.x) / b.s,
            y = (E.clientY - b.r.top - b.y) / b.s;
          mx = fx * (1 - 1 / z) + x / z;
          my = fy * (1 - 1 / z) + y / z;
          X.setAttribute("transform", `translate(${mx.toFixed(1)})`);
          Y.setAttribute("transform", `translate(0 ${my.toFixed(1)})`);
          const h = E.target.classList && E.target.classList.contains("hit") ? E.target : null;
          {
            const i = h ? h.parentNode.dataset.i : null;
            cg.forEach((g) => g.classList.toggle("on", i !== null && g.dataset.i.split(" ").includes(i)));
          }
          c.classList.toggle("fo", !!h);
          rd.textContent = h ? h.dataset.r : `X ${((mx - OX) * U).toFixed(0)}   Y ${((OY - my) * U).toFixed(0)}`;
        }
        if (c.classList.contains("grid")) rule();
        if (z !== zt) look();
      },
      look = () => {
        if (!qr) {
          was = performance.now() - 16;
          qr = requestAnimationFrame(draw);
        }
      };
    v.addEventListener("pointerenter", () => {
      box = null;
      ink = "";
    });
    v.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      E = e;
      box = box && Math.abs(box.at - scrollY) < 1 ? box : Object.assign(base(), { at: scrollY });
      c.classList.add("pt");
      look();
    });
    v.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse" || e.button) return;
      e.preventDefault();
      E = e;
      box = Object.assign(base(), { at: scrollY });
      const x = (e.clientX - box.r.left - box.x) / box.s,
        y = (e.clientY - box.r.top - box.y) / box.s;
      if (z === 1) {
        fx = x;
        fy = y;
      }
      zt = 2.8;
      v.setPointerCapture(e.pointerId);
      look();
    });
    const out = () => {
      if (zt !== 1) {
        zt = 1;
        look();
      }
    };
    ["pointerup", "pointercancel", "lostpointercapture"].forEach((n) => v.addEventListener(n, out));
    v.addEventListener("pointerleave", () => {
      E = null;
      c.classList.remove("pt", "fo");
      rd.textContent = "";
      cg.forEach((g) => g.classList.remove("on"));
      out();
      look();
    });
    addEventListener("resize", () => {
      box = null;
      fitk();
      if (c.classList.contains("grid")) look();
    });
    root.addEventListener("theme", () => {
      ink = "";
      if (c.classList.contains("grid")) rule();
    });
    if (!still) put(0);
    addEventListener("beforeprint", () => {
      stop();
      put(1);
      bar.value = 1000;
    });
  });

  /* 인쇄: 아직 화면에 나오지 않은 도표도 완성된 모습으로 찍고, 영상 자리에는 첫 화면을 넣습니다 */
  addEventListener("beforeprint", () => $$(".pre").forEach((e) => e.classList.remove("pre")));
  addEventListener("load", () =>
    $$(".film video[poster]").forEach((v) => {
      const m = new Image();
      m.className = "pp";
      m.alt = "";
      m.src = v.poster;
      v.after(m);
    }),
  );

  /* 색: 배경, 로고 종류, 크기 바꾸기 */
  $$("[data-play]").forEach((p) => {
    const st = $(".stage", p),
      main = p.dataset.main,
      L = (h) => {
        const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
        return (0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]) / 255;
      };
    const rp = $(".rp", st);
    const bg = (h, from) => {
      const old = st.style.getPropertyValue("--sb");
      if (from && !still && old && old !== h) {
        const r = st.getBoundingClientRect(),
          f = from.getBoundingClientRect(),
          x = Math.max(0, Math.min(r.width, f.x + f.width / 2 - r.x)),
          y = Math.max(0, Math.min(r.height, f.y + f.height / 2 - r.y)),
          R = Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y)),
          w = el('<span class="wp"></span>');
        w.style.background = old;
        st.style.transition = "none";
        $$(".wp", st).forEach((o) => o.remove());
        st.prepend(w);
        const n = el('<span class="wp"></span>');
        n.style.background = h;
        w.after(n);
        n.animate([{ clipPath: `circle(0 at ${x}px ${y}px)` }, { clipPath: `circle(${R}px at ${x}px ${y}px)` }], {
          duration: 620,
          easing: "cubic-bezier(.4,0,.15,1)",
        }).onfinish = () => {
          w.remove();
          n.remove();
        };
      }
      st.style.setProperty("--sb", h);
      st.style.setProperty("--lc", L(h) > 0.72 ? (h !== main && (L(main) < 0.8 || L(h) > 0.97) ? main : "#15171c") : "#ffffff");
      $$(".sr", p).forEach((b) => b.setAttribute("aria-pressed", b.dataset.bg === h));
    };
    $$(".sr", p).forEach((b) => (b.onclick = () => bg(b.dataset.bg, $("i", b))));
    bg(main);
    $$("[data-v]", p).forEach(
      (b) =>
        (b.onclick = () => {
          $$("[data-v]", p).forEach((x) => x.setAttribute("aria-pressed", x === b));
          $$(".v", st).forEach((v, i) => v.classList.toggle("on", i === +b.dataset.v));
        }),
    );
    const r = $("input", p),
      o = $("output", p);
    let cur = 100,
      run = 0;
    const step = () => {
      cur += (r.value - cur) * 0.18;
      if (Math.abs(r.value - cur) < 0.1) cur = +r.value;
      st.style.setProperty("--z", cur / 100);
      run = cur !== +r.value ? requestAnimationFrame(step) : 0;
    };
    r.oninput = () => {
      o.textContent = r.value + "%";
      run = run || requestAnimationFrame(step);
    };
    /* 로고 모션: 심볼이 먼저 그려지고 이름이 왼쪽부터 따라 나옵니다 */
    let A = [];
    const go = () => {
      A.forEach((a) => a.cancel());
      A = [];
      $$(".an", st).forEach((e) => e.classList.remove("an"));
      if (still) return;
      const s = $(".v.on svg", st);
      if (!s) return;
      s.classList.add("an");
      const P = $$("path", s),
        two = P.some((q) => q.hasAttribute("data-w")) && P.some((q) => !q.hasAttribute("data-w"));
      P.forEach((q, i) => {
        const w = !two || q.hasAttribute("data-w"),
          k = q.classList.contains("k"),
          d = (two && w ? 620 : 0) + (w ? q.dataset.x * 420 : 0),
          e = "cubic-bezier(.45,0,.15,1)";
        A.push(
          w && two
            ? q.animate(
                [
                  { opacity: 0, transform: "translateY(10px)" },
                  { opacity: 1, transform: "none" },
                ],
                { duration: 520, delay: d, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" },
              )
            : k
              ? q.animate([{ opacity: 0 }, { opacity: 0, offset: 0.6 }, { opacity: 1 }], { duration: 1000, delay: d, fill: "backwards" })
              : q.animate(
                  [
                    { strokeDashoffset: 1, fillOpacity: 0 },
                    { strokeDashoffset: 0, fillOpacity: 0, offset: 0.66 },
                    { strokeDashoffset: 0, fillOpacity: 1 },
                  ],
                  { duration: 1050, delay: d, easing: e, fill: "backwards" },
                ),
        );
      });
      const mine = A;
      Promise.all(A.map((a) => a.finished))
        .then(() => {
          if (mine === A) {
            s.classList.remove("an");
          }
        })
        .catch(() => {});
    };
    rp.onclick = go;
    if (!still)
      new IntersectionObserver(
        (E, o) =>
          E.forEach((e) => {
            if (e.isIntersecting) {
              o.disconnect();
              go();
            }
          }),
        { threshold: 0.5 },
      ).observe(st);
  });

  /* 기준 그리드: Shift와 G를 함께 누르면 12칸과 8px 가로줄이 보입니다 */
  page.append(el(`<div class="ov" aria-hidden="true">${"<i></i>".repeat(12)}</div>`));
  addEventListener("keydown", (e) => {
    if (e.code === "KeyG" && e.shiftKey && !e.target.matches("input") && !e.ctrlKey && !e.metaKey && !e.altKey && !$("dialog[open]"))
      root.classList.toggle("show-grid");
  });

  /* 캔버스: 화면 배율에 맞춰 선명하게. 크기나 밝기가 바뀌면 다시 그립니다 */
  const crisp = (cv, draw) => {
    const g = cv.getContext("2d");
    let w = 0,
      h = 0;
    const fit = () => {
      const D = Math.min(2, devicePixelRatio || 1),
        W = cv.clientWidth,
        H = cv.clientHeight;
      if (!W) return;
      w = W;
      h = H;
      cv.width = Math.round(W * D);
      cv.height = Math.round(H * D);
      g.setTransform(D, 0, 0, D, 0, 0);
      draw(g, w, h);
    };
    new ResizeObserver(fit).observe(cv);
    root.addEventListener("theme", () => requestAnimationFrame(() => w && draw(g, w, h)));
    return () => w && draw(g, w, h);
  };
  const clamp = (x) => Math.max(0, Math.min(1, x)),
    ease3 = (x) => 1 - Math.pow(1 - clamp(x), 3);
  /* 손가락마다 조금씩 늦게 펴집니다 */
  const fingers = (t) =>
    [0, 1, 2, 3, 4].map((i) => {
      const v = clamp(t * 1.32 - i * 0.08);
      return v * v * (3 - 2 * v);
    });

  /* 스크롤하는 동안에는 캔버스를 다시 그리지 않아 화면이 끊기지 않게 합니다 */
  let slid = -1e9;
  addEventListener("scroll", () => (slid = performance.now()), { passive: true });
  const sliding = () => performance.now() - slid < 140;

  /* 구조체: 작품과 같은 배치입니다. 세 겹의 구에 점을 고르게 놓고(피보나치 배열) 가까운 점끼리 잇습니다 */
  const LAY = [
    [240, 1.65, 0.56, 4],
    [120, 1.1, 0.62, 5],
    [60, 0.62, 0.7, 6],
  ];
  const SHELL = $("[data-scrub=structure],[data-bs]")
    ? LAY.map(([n, r, d, m]) => {
        const phi = Math.PI * (3 - Math.sqrt(5)),
          p = [],
          e = [];
        for (let i = 0; i < n; i++) {
          const y = 1 - (i / (n - 1)) * 2,
            q = Math.sqrt(Math.max(0, 1 - y * y));
          p.push([Math.cos(phi * i) * q * r, y * r, Math.sin(phi * i) * q * r]);
        }
        for (let i = 0; i < n; i++)
          for (let j = i + 1, c = 0; j < n && c < m; j++)
            if (Math.hypot(p[i][0] - p[j][0], p[i][1] - p[j][1], p[i][2] - p[j][2]) < d) {
              e.push([i, j]);
              c++;
            }
        return { p, e };
      })
    : [];
  const structure = (g, { x, y, s, k = 1, a = 0.38, b = 0.3, on = [1, 1, 1], col, dot = 2.2, lw = 0.9, low = 0.2 }) => {
    const ca = Math.cos(a),
      sa = Math.sin(a),
      cb = Math.cos(b),
      sb = Math.sin(b),
      L = [[], [], [], []],
      D = [];
    SHELL.forEach((S, q) => {
      if (!on[q]) return;
      const P = S.p.map(([X, Y, Z]) => {
        const u = X * ca + Z * sa,
          w = -X * sa + Z * ca;
        return [x + u * s * k, y - (Y * cb - w * sb) * s * k, (Y * sb + w * cb) / 1.65];
      });
      for (const [i, j] of S.e) L[Math.max(0, Math.min(3, (((P[i][2] + P[j][2]) / 2 + 1) * 2) | 0))].push(P[i], P[j]);
      D.push(...P);
    });
    g.strokeStyle = g.fillStyle = col;
    g.lineWidth = lw;
    L.forEach((l, q) => {
      g.globalAlpha = low + ((0.78 - low) * q) / 3;
      g.beginPath();
      for (let i = 0; i < l.length; i += 2) {
        g.moveTo(l[i][0], l[i][1]);
        g.lineTo(l[i + 1][0], l[i + 1][1]);
      }
      g.stroke();
    });
    D.sort((p, q) => p[2] - q[2]);
    for (const p of D) {
      const z = (p[2] + 1) / 2;
      g.globalAlpha = 0.38 + 0.62 * z;
      g.beginPath();
      g.arc(p[0], p[1], dot * (0.62 + 0.38 * z), 0, 7);
      g.fill();
    }
    g.globalAlpha = 1;
  };
  const inkOf = (e) => {
    const s = getComputedStyle(e);
    return { ink: s.color, col: root.classList.contains("dark-mode") ? "#86b2f0" : s.getPropertyValue("--c").trim() || "#2f6fd0" };
  };

  /* 손을 펼친 만큼: 막대를 움직이면 손 뼈대와 작품이 같은 값으로 움직입니다 */
  $$("[data-scrub]").forEach((c) => {
    const cv = $("canvas", c),
      bar = $(".tl input", c),
      hand = $(".hand", c),
      flower = c.dataset.scrub === "flower";
    let t = 1,
      to = 1,
      raf = 0,
      prev = 0,
      seen = false,
      first = true;
    let sheet = null,
      full = null,
      a = 0.38,
      b = 0.3,
      va = 0,
      on = [1, 1, 1],
      hold = null,
      rest = false,
      breath = 0;
    const paint = crisp(cv, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      if (flower) {
        if (!sheet) return;
        if (t > 0.996 && full) {
          g.drawImage(full, 0, 0, w, h);
          return;
        }
        const N = 5,
          S = sheet.width / N,
          f = t * (N * N - 1),
          i = Math.min(N * N - 1, f | 0),
          p = f - i,
          put = (j) => g.drawImage(sheet, (j % N) * S, ((j / N) | 0) * S, S, S, 0, 0, w, h);
        g.globalAlpha = 1;
        put(i);
        if (p > 0.01 && i < N * N - 1) {
          g.globalAlpha = p;
          put(i + 1);
          g.globalAlpha = 1;
        }
        return;
      }
      const { ink, col } = inkOf(c),
        R = w * 0.4,
        k = (0.8 + 0.24 * t) * (1 + Math.sin(breath) * 0.008);
      g.strokeStyle = ink;
      g.globalAlpha = 0.4;
      g.lineWidth = 1;
      g.setLineDash([4, 4]);
      g.beginPath();
      g.arc(w / 2, h / 2, R, 0, 7);
      g.stroke();
      g.setLineDash([]);
      g.globalAlpha = 1;
      structure(g, { x: w / 2, y: h / 2, s: R / 1.65, k, a, b, on, col });
    });
    let cost = 0,
      last = 0;
    const put = () => {
      const s = performance.now();
      setHand(hand, fingers(t));
      paint();
      last = performance.now();
      cost = cost * 0.8 + (last - s) * 0.2;
    };
    const tick = (now) => {
      /* 스크롤 중이거나, 느린 기기에서 바로 앞에 그렸으면 이번 차례는 건너뜁니다 */
      if (hold === null && (sliding() || (cost > 7 && performance.now() - last < 28))) {
        if (sliding()) prev = now;
        raf = seen ? requestAnimationFrame(tick) : 0;
        return;
      }
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      const was = t;
      if (Math.abs(to - t) > 0.0004) {
        t += (to - t) * (1 - Math.exp(-dt * (first ? 2.6 : 11)));
        if (first) bar.value = t * 1000;
      } else {
        t = to;
        if (first && t === 1) {
          first = false;
          bar.value = 1000;
        }
      }
      let go = t !== was;
      if (!flower && !rest) {
        if (hold === null) {
          va *= Math.exp(-dt * 2.2);
          a += (va + 0.11) * dt;
        }
        breath += dt * 1.5;
        go = true;
      }
      if (go) put();
      raf = seen && (go || (!flower && !rest)) ? requestAnimationFrame(tick) : 0;
    };
    const run = () => {
      if (!raf && seen) {
        prev = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };
    bar.addEventListener("pointerdown", () => (first = false));
    bar.oninput = () => {
      first = false;
      to = bar.value / 1000;
      if (still) {
        t = to;
        put();
      } else run();
    };
    if (!flower) {
      const rd = $(".rd", c),
        count = () => {
          const n = [0, 0];
          SHELL.forEach((s, i) => {
            if (on[i]) {
              n[0] += s.p.length;
              n[1] += s.e.length;
            }
          });
          rd.textContent = `점 ${n[0]}개, 선 ${n[1].toLocaleString()}개`;
        };
      count();
      $$(".ct button", c).forEach(
        (q, i) =>
          (q.onclick = () => {
            on[i] = on[i] ? 0 : 1;
            q.setAttribute("aria-pressed", !!on[i]);
            count();
            put();
          }),
      );
      /* 계속 도는 움직임을 멈추는 단추 */
      if (!still) {
        const q = el('<button type="button" aria-pressed="false">움직임 멈춤</button>');
        q.onclick = () => {
          rest = !rest;
          q.setAttribute("aria-pressed", rest);
          run();
        };
        $(".ct", c).append(q);
      }
      cv.addEventListener("pointerdown", (e) => {
        if (e.pointerType === "mouse" && e.button) return;
        hold = [e.clientX, e.clientY, e.timeStamp];
        va = 0;
        cv.setPointerCapture(e.pointerId);
      });
      cv.addEventListener("pointermove", (e) => {
        if (!hold) return;
        const dx = e.clientX - hold[0],
          dy = e.clientY - hold[1],
          dt = Math.max(1, e.timeStamp - hold[2]);
        a += dx * 0.008;
        b = Math.max(-1.2, Math.min(1.2, b + (e.pointerType === "mouse" ? dy * 0.008 : 0)));
        va = 0.7 * va + ((0.3 * dx * 0.008) / dt) * 1000;
        hold = [e.clientX, e.clientY, e.timeStamp];
        if (still || rest) put();
      });
      ["pointerup", "pointercancel"].forEach((n) => cv.addEventListener(n, () => (hold = null)));
    }
    const load = (src) => {
      const i = new Image();
      i.src = src;
      return i.decode().then(() => i);
    };
    if (flower)
      new IntersectionObserver(
        (E, o) => {
          if (E.some((e) => e.isIntersecting)) {
            o.disconnect();
            load(c.dataset.sheet)
              .then((i) => {
                sheet = i;
                put();
              })
              .catch(() => {});
            load(c.dataset.full)
              .then((i) => {
                full = i;
                put();
              })
              .catch(() => {});
          }
        },
        { rootMargin: "600px" },
      ).observe(c);
    if (still) {
      put();
      return;
    }
    t = 0;
    bar.value = 0;
    put();
    new IntersectionObserver(
      (E) => {
        seen = E[E.length - 1].isIntersecting;
        run();
      },
      { threshold: 0.3 },
    ).observe(c);
  });

  /* 손동작마다 구조체가 어떻게 움직이는지. 화면에 들어올 때와 마우스를 올렸을 때 한 번 움직입니다 */
  $$("[data-bs]").forEach((cv) => {
    const kind = cv.dataset.bs,
      box = cv.parentNode;
    let p = 1,
      raf = 0,
      t0 = 0;
    const paint = crisp(cv, (g, w, h) => {
      const { ink, col } = inkOf(box),
        R = h * 0.31,
        x = w * 0.66,
        y = h / 2,
        q = ease3(p),
        k = kind === "open" ? 1 + 0.12 * q : kind === "fist" ? 1 - 0.16 * q : 1;
      g.clearRect(0, 0, w, h);
      g.lineCap = g.lineJoin = "round";
      if (kind === "rock")
        for (let i = 0; i < 3; i++) {
          const u = clamp(p * 1.5 - i * 0.22);
          if (u <= 0) continue;
          g.globalAlpha = (0.62 - 0.17 * i) * Math.min(1, u * 2);
          g.strokeStyle = col;
          g.lineWidth = 1.6 - 0.3 * i;
          g.beginPath();
          g.arc(x, y, R + R * 0.2 * (i + 1) * ease3(u), 0, 7);
          g.stroke();
        }
      g.globalAlpha = 1;
      structure(g, { x, y, s: R / 1.65, k, a: 0.38 + (kind === "point" ? 0.5 * (q - 1) : 0), col, dot: 1.05, lw: 0.5, low: 0.24 });
      if (kind === "open" || kind === "fist") {
        g.strokeStyle = ink;
        g.globalAlpha = 0.7;
        g.lineWidth = 1;
        g.setLineDash([4, 4]);
        g.beginPath();
        g.arc(x, y, R, 0, 7);
        g.stroke();
        g.setLineDash([]);
        g.lineWidth = 1.4;
        for (const d of [45, 135, 225, 315]) {
          const u = Math.cos((d * Math.PI) / 180),
            v = Math.sin((d * Math.PI) / 180),
            o = kind === "open",
            r0 = o ? R + 8 : R + 20,
            r1 = o ? R + 8 + 12 * q : R + 20 - 12 * q,
            n = o ? 1 : -1,
            X = x + u * r1,
            Y = y + v * r1,
            s = 4.5;
          g.beginPath();
          g.moveTo(x + u * r0, y + v * r0);
          g.lineTo(X, Y);
          g.moveTo(X - n * u * s - v * s, Y - n * v * s + u * s);
          g.lineTo(X, Y);
          g.lineTo(X - n * u * s + v * s, Y - n * v * s - u * s);
          g.stroke();
        }
        g.globalAlpha = 1;
      }
      const z = h * 0.003,
        hx = w * 0.2,
        hy = y + (kind === "fist" ? h * 0.19 : h * 0.31),
        r = kind === "point" ? (26 * Math.PI) / 180 : 0,
        J = joints(POSE[kind]).map(([X, Y]) => [hx + (X * Math.cos(r) - Y * Math.sin(r)) * z, hy + (X * Math.sin(r) + Y * Math.cos(r)) * z]);
      if (kind === "point") {
        const T = J[8];
        g.strokeStyle = col;
        g.lineWidth = 2.2;
        g.beginPath();
        g.moveTo(T[0], T[1]);
        g.lineTo(T[0] + (x - T[0]) * q, T[1] + (y - T[1]) * q);
        g.stroke();
      }
      g.strokeStyle = ink;
      g.lineWidth = 1.4;
      BONE.forEach((b, i) => {
        g.globalAlpha = i ? 0.82 : 0.5;
        g.beginPath();
        b.forEach((j, n) => (n ? g.lineTo(J[j][0], J[j][1]) : g.moveTo(J[j][0], J[j][1])));
        g.stroke();
      });
      g.globalAlpha = 1;
      J.forEach((j, i) => {
        const t = i && i % 4 === 0;
        g.fillStyle = t ? col : ink;
        g.beginPath();
        g.arc(j[0], j[1], t ? 2.4 : 1.6, 0, 7);
        g.fill();
      });
    });
    let at = 0;
    const step = (t) => {
        if (sliding()) {
          t0 += t - (at || t);
          at = t;
          raf = requestAnimationFrame(step);
          return;
        }
        at = t;
        p = Math.min(1, Math.max(0, (t - t0) / 1000));
        paint();
        raf = p < 1 ? requestAnimationFrame(step) : 0;
      },
      go = () => {
        if (still) return;
        cancelAnimationFrame(raf);
        at = 0;
        t0 = performance.now();
        raf = requestAnimationFrame(step);
      };
    box.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "mouse") go();
    });
    if (!still)
      new IntersectionObserver(
        (E, o) => {
          if (E.some((e) => e.isIntersecting)) {
            o.disconnect();
            go();
          }
        },
        { threshold: 0.6 },
      ).observe(cv);
  });

  /* 손동작으로 분위기 바꾸기: 실제 웹과 같은 순서로 넘어갑니다 */
  $$("[data-mood]").forEach((m) => {
    const I = $$(".scr img", m),
      N = I.map((i) => i.alt),
      n = I.length - 1,
      lb = $(".mn", m.parentNode);
    let k = 0,
      dark = false;
    const show = () => {
      const j = dark ? n : k;
      I.forEach((x, i) => x.classList.toggle("on", i === j));
      lb.textContent = N[j];
    };
    $$("button", m).forEach(
      (b) =>
        (b.onclick = () => {
          I.forEach((i) => (i.loading = "eager"));
          const d = b.dataset.g;
          if (d === "dark") dark = !dark;
          else {
            dark = false;
            k = (k + (d === "next" ? 1 : n - 1)) % n;
          }
          show();
        }),
    );
    show();
  });

  /* 마우스오버 웹: 실제 사이트처럼 지나간 자리에 두 번째 사진을 둥근 붓으로 그리고, 멈추면 서서히 지웁니다
     처음 보일 때 한 번 저절로 지나갑니다. 동작 줄이기를 켜면 직접 움직일 때만 그립니다 */
  $$("[data-reveal]").forEach((box) => {
    const cv = el('<canvas aria-hidden="true"></canvas>'),
      g = cv.getContext("2d"),
      brush = document.createElement("canvas"),
      b = brush.getContext("2d"),
      top = new Image();
    let w = 0,
      h = 0,
      r = 0,
      last = null,
      dots = [],
      idle = 1e9,
      prev = 0,
      raf = 0,
      auto = 0,
      ready = false;
    top.decoding = "async";
    top.onload = () => {
      ready = true;
      watch.observe(box);
    };
    box.append(cv);
    const size = () => {
        const d = Math.min(devicePixelRatio || 1, 2);
        w = cv.width = Math.max(1, Math.round(box.clientWidth * d));
        h = cv.height = Math.max(1, Math.round(box.clientHeight * d));
        r = Math.max(46 * d, w * 0.105);
        brush.width = brush.height = Math.ceil(r * 2);
        last = null;
      },
      stamp = (x, y) => {
        const n = brush.width,
          f = b.createRadialGradient(r, r, 0, r, r, r);
        f.addColorStop(0, "#fff");
        f.addColorStop(0.55, "rgba(255,255,255,.82)");
        f.addColorStop(1, "rgba(255,255,255,0)");
        b.globalCompositeOperation = "source-over";
        b.clearRect(0, 0, n, n);
        b.fillStyle = f;
        b.fillRect(0, 0, n, n);
        b.globalCompositeOperation = "source-in";
        const s = Math.max(w / top.naturalWidth, h / top.naturalHeight),
          tw = top.naturalWidth * s,
          th = top.naturalHeight * s;
        b.drawImage(top, (w - tw) / 2 - x + r, (h - th) / 2 - y + r, tw, th);
        g.drawImage(brush, x - r, y - r);
      },
      to = (x, y) => {
        if (last) {
          const dx = x - last[0],
            dy = y - last[1],
            n = Math.min(60, Math.ceil(Math.hypot(dx, dy) / (r * 0.3)));
          for (let i = 1; i <= n; i++) dots.push([last[0] + (dx * i) / n, last[1] + (dy * i) / n]);
        } else dots.push([x, y]);
        last = [x, y];
        if (!raf) {
          prev = performance.now();
          raf = requestAnimationFrame(tick);
        }
      },
      tick = (t) => {
        const k = Math.max(0.2, Math.min(4, (t - prev) / 16.7));
        prev = t;
        if (auto) {
          const u = (t - auto) / 2600;
          if (u < 1) to(w * (0.2 + 0.6 * u), h * (0.46 + 0.2 * Math.sin(u * Math.PI * 2)));
          else {
            auto = 0;
            last = null;
          }
        }
        idle = dots.length ? 0 : idle + k;
        const a = dots.length ? 0.016 : Math.min(0.016 + idle * 0.0016, 0.5);
        g.globalCompositeOperation = "destination-out";
        g.fillStyle = `rgba(0,0,0,${1 - Math.pow(1 - a, k)})`;
        g.fillRect(0, 0, w, h);
        g.globalCompositeOperation = "source-over";
        dots.splice(0).forEach((d) => stamp(d[0], d[1]));
        if (idle < 150 || auto) raf = requestAnimationFrame(tick);
        else {
          raf = 0;
          g.clearRect(0, 0, w, h);
        }
      },
      watch = new IntersectionObserver(
        (E) => {
          if (!E.some((e) => e.isIntersecting)) return;
          watch.disconnect();
          if (still || last) return;
          auto = prev = performance.now();
          raf = raf || requestAnimationFrame(tick);
        },
        { threshold: 0.6 },
      );
    new ResizeObserver(size).observe(box);
    size();
    box.addEventListener("pointermove", (e) => {
      if (!ready) return;
      const q = box.getBoundingClientRect();
      auto = 0;
      to(((e.clientX - q.left) / q.width) * w, ((e.clientY - q.top) / q.height) * h);
    });
    ["pointerleave", "pointercancel", "pointerup"].forEach((n) => box.addEventListener(n, () => (last = null)));
    top.src = box.dataset.reveal;
  });

  /* 도표: 화면에 들어오면 한 번 그려집니다 */
  if (!still) {
    const io = new IntersectionObserver(
      (E) =>
        E.forEach((e) => {
          if (e.isIntersecting) {
            io.unobserve(e.target);
            e.target.classList.remove("pre");
            if (e.target.play) e.target.play();
          }
        }),
      { threshold: 0.35 },
    );
    $$(".pn").forEach((e) => {
      e.classList.add("pre");
      io.observe(e);
    });
  } else $$("[data-cons]").forEach((c) => c.play());

  /* 부드러운 스크롤: PC 마우스 휠에만 짧은 관성을 줍니다. 터치패드, 터치, 키보드, 스크롤 막대는 브라우저 기본 그대로입니다 */
  if (!embed) {
    const calm = matchMedia("(prefers-reduced-motion:reduce)");
    let to = 0,
      pos = 0,
      raf = 0,
      prev = 0,
      pad = -1e9,
      set = 0;
    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };
    const step = (t) => {
      const dt = Math.max(0, Math.min(50, t - prev));
      prev = t;
      if (Math.abs(scrollY - set) > 2) {
        raf = 0;
        return;
      }
      to = Math.min(to, Math.max(0, docH - innerHeight));
      pos += (to - pos) * (1 - Math.exp(-dt / 85));
      if (Math.abs(to - pos) < 0.5) pos = to;
      scrollTo({ top: pos, behavior: "instant" });
      set = scrollY;
      raf = pos === to ? 0 : requestAnimationFrame(step);
    };
    /* 휠 한 칸은 wheelDelta가 120의 배수입니다. 터치패드는 더 잘게 나뉜 값이 이어서 들어옵니다 */
    const notch = (e) => {
      const w = Math.abs(e.wheelDeltaY || 0),
        n = e.timeStamp;
      if (e.deltaX || !w || w % 120) {
        pad = n;
        return false;
      }
      return n - pad > 400;
    };
    addEventListener(
      "wheel",
      (e) => {
        if (
          !notch(e) ||
          calm.matches ||
          e.ctrlKey ||
          e.shiftKey ||
          e.defaultPrevented ||
          going ||
          root.classList.contains("menu") ||
          $("dialog[open]") ||
          e.target.closest(".side")
        ) {
          stop();
          return;
        }
        e.preventDefault();
        if (!docH) size();
        if (!raf) {
          pos = to = set = scrollY;
          prev = performance.now();
        }
        to = Math.max(0, Math.min(docH - innerHeight, to + e.deltaY * (e.deltaMode === 1 ? 33 : 1)));
        raf = raf || requestAnimationFrame(step);
      },
      { passive: false },
    );
    ["pointerdown", "keydown", "touchstart"].forEach((n) => addEventListener(n, stop, { passive: true, capture: true }));
  }
})();
