function toggleMenu() {
  const menu = document.getElementById("menu");

  if (menu) {
    menu.classList.toggle("active");
  }
}

/* =========================
   セクション
========================= */
const sections =
  document.querySelectorAll(".section");

/* 背景 */
const bg1 =
  document.getElementById("bg1");

const bg2 =
  document.getElementById("bg2");

let current = bg1;
let next = bg2;

let currentBg = "";
let activeSection = null;

/* =========================
   碇・鎖
========================= */
const anchor =
  document.getElementById("anchorWrap");

const chain =
  document.querySelector(".chain-wrap");

/* =========================
   スクロール比率
========================= */
let progress = 0;

/* =========================
   画像プリロード
========================= */
sections.forEach(section => {

  if (section.dataset.bg) {

    const img = new Image();

    img.src = section.dataset.bg;

  }

});

/* =========================
   初期化
========================= */
window.addEventListener("load", () => {

  if (!sections.length || !bg1) return;

  const first = sections[0];

  /* 最初背景 */
  if (first.dataset.bg) {

    bg1.style.backgroundImage =
      `url(${first.dataset.bg})`;

  }

  bg1.classList.add("active");

  currentBg = first.dataset.bg || "";

  /* 最初section */
  first.classList.add("active");

  activeSection = first;

  /* 初回scroll判定 */
  window.dispatchEvent(
    new Event("scroll")
  );

});

/* =========================
   スクロール
========================= */
window.addEventListener("scroll", () => {

  /* ナビ */
  const nav =
    document.getElementById("nav");

  if (nav) {

    nav.classList.toggle(
      "scrolled",
      window.scrollY > 50
    );

  }

  /* =========================
     section判定
  ========================= */
  let closest = null;

  sections.forEach(section => {

    const rect =
      section.getBoundingClientRect();

    /* 上150px基準 */
    if (
      rect.top <= 150 &&
      rect.bottom >= 150
    ) {

      closest = section;

    }

  });

  /* section切替 */
  if (closest && closest !== activeSection) {

    sections.forEach(section => {

      section.classList.remove("active");

    });

    closest.classList.add("active");

    activeSection = closest;

    /* 背景 */
    if (currentBg !== closest.dataset.bg) {

      currentBg = closest.dataset.bg;

      changeBg(currentBg);

    }

  }

  /* =========================
     スクロール進行度
  ========================= */
  const maxScroll =
    document.documentElement.scrollHeight
    - window.innerHeight;

  progress =
    maxScroll > 0
      ? window.scrollY / maxScroll
      : 0;

});

/* =========================
   背景切替
========================= */
function changeBg(url) {

  if (!next) return;

  next.style.backgroundImage =
    `url(${url})`;

  next.classList.add("active");

  requestAnimationFrame(() => {

    requestAnimationFrame(() => {

      current.classList.remove("active");

      [current, next] =
        [next, current];

    });

  });

}

/* =========================
   アニメーション
========================= */
function animate() {

  /* =========================
     碇
  ========================= */
  if (anchor) {

    const baseY =
      parseFloat(
        getComputedStyle(anchor).top
      );

    const anchorHeight =
      anchor.offsetHeight;

    /* 一番下 */
    const maxMove =
      window.innerHeight
      - baseY
      - anchorHeight
      - 50;

    const targetY = baseY + progress * maxMove;

    /* 現在値 */
    const currentY =
      parseFloat(anchor.dataset.y || 0);

    /* 慣性 */
    const nextY =
      currentY +
      (targetY - currentY) * 0.12;

    anchor.dataset.y = nextY;

    anchor.style.transform = `translateY(${nextY}px)`;

  }

  /* =========================
     鎖
  ========================= */
  if (chain) {

    const maxChainLength =
      window.innerHeight * 0.9;

    const targetH =
      150 +
      progress *
      (maxChainLength - 150);

    let currentH =
      parseFloat(chain.dataset.h || 150);

    /* 慣性 */
    currentH +=
      (targetH - currentH) * 0.1;

    chain.dataset.h = currentH;

    chain.style.height =
      `${currentH}px`;

  }

  requestAnimationFrame(animate);

}

/* =========================
   TOP戻る
========================= */
if (anchor) {

  anchor.addEventListener("click", () => {

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  });

}

/* 開始 */
animate();

/* =========================
   OPENING
========================= */

const opening =
  document.getElementById("opening");

setTimeout(() => {

  opening.classList.add("hide");

}, 6200);
