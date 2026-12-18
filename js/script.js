
/* =========================
   メニュー
========================= */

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

  if (first.dataset.bg) {
    bg1.style.backgroundImage =
      `url(${first.dataset.bg})`;
  }

  bg1.classList.add("active");

  currentBg = first.dataset.bg || "";

  first.classList.add("active");

  activeSection = first;

  window.dispatchEvent(
    new Event("scroll")
  );

});


/* =========================
   スクロール
========================= */

window.addEventListener("scroll", () => {

  const nav =
    document.getElementById("nav");

  if (nav) {
    nav.classList.toggle(
      "scrolled",
      window.scrollY > 50
    );
  }


  /* セクション判定 */

  let closest = null;

  sections.forEach(section => {

    const rect =
      section.getBoundingClientRect();

    if (
      rect.top <= 150 &&
      rect.bottom >= 150
    ) {
      closest = section;
    }

  });


  /* セクション切り替え */

  if (closest && closest !== activeSection) {

    sections.forEach(section => {
      section.classList.remove("active");
    });

    closest.classList.add("active");

    activeSection = closest;


    /* 背景切り替え */

    if (currentBg !== closest.dataset.bg) {

      currentBg = closest.dataset.bg;

      changeBg(currentBg);

    }

  }


  /* スクロール進行度 */

  const maxScroll =
    document.documentElement.scrollHeight
    - window.innerHeight;

  progress =
    maxScroll > 0
      ? window.scrollY / maxScroll
      : 0;

});


/* =========================
   背景切り替え
========================= */

function changeBg(url) {

  if (!next || !url) return;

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

  /* 碇 */

  if (anchor) {

    const baseY =
      parseFloat(
        getComputedStyle(anchor).top
      );

    const anchorHeight =
      anchor.offsetHeight;

    const maxMove =
      window.innerHeight
      - baseY
      - anchorHeight
      - 50;

    const targetY =
      baseY + progress * maxMove;

    const currentY =
      parseFloat(anchor.dataset.y || 0);

    const nextY =
      currentY +
      (targetY - currentY) * 0.12;

    anchor.dataset.y = nextY;

    anchor.style.transform =
      `translateY(${nextY}px)`;

  }


  /* 鎖 */

  if (chain) {

    const maxChainLength =
      window.innerHeight * 0.9;

    const targetH =
      150 +
      progress *
      (maxChainLength - 150);

    let currentH =
      parseFloat(chain.dataset.h || 150);

    currentH +=
      (targetH - currentH) * 0.1;

    chain.dataset.h = currentH;

    chain.style.height =
      `${currentH}px`;

  }

  requestAnimationFrame(animate);

}


/* =========================
   碇クリックでTOPへ
========================= */

if (anchor) {

  anchor.addEventListener("click", () => {

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  });

}


/* アニメーション開始 */

animate();


/* =========================
   OPENING
========================= */

const opening =
  document.getElementById("opening");

if (opening) {

  if (sessionStorage.getItem("openingPlayed")) {

    opening.style.display = "none";
    opening.setAttribute("aria-hidden", "true");

  } else {

    sessionStorage.setItem("openingPlayed", "true");

    setTimeout(() => {

      opening.classList.add("hide");

      opening.addEventListener("animationend", () => {

        opening.style.display = "none";
        opening.setAttribute("aria-hidden", "true");

      }, { once: true });

    }, 3500);

  }

}


/* =========================
   ACTIVITY 詳細ポップアップ
========================= */

const activityModal =
  document.getElementById("activityModal");

const activityModalTitle =
  document.getElementById("activityModalTitle");

const activityModalImage =
  document.getElementById("activityModalImage");

const activityModalDescription =
  document.getElementById("activityModalDescription");

const activityModalClose =
  document.getElementById("activityModalClose");


function openActivityModal(card) {

  if (!activityModal || !card) return;

  const title =
    card.querySelector("h2")?.textContent.trim()
    || "活動紹介";

  const detailImage =
    card.dataset.detailImage;

  const chestImage =
    card.querySelector(".activity-image img");

  activityModalTitle.textContent = title;

  if (detailImage) {
    activityModalImage.src = detailImage;
  } else if (chestImage) {
    activityModalImage.src = chestImage.src;
  }

  activityModalImage.alt = title;

  activityModalDescription.textContent =
    title + "の活動内容を紹介します。ここに詳しい説明を入力してください。";

  activityModal.classList.add("show");
  activityModal.setAttribute("aria-hidden", "false");

  document.body.classList.add("modal-open");

}


function closeActivityModal() {

  if (!activityModal) return;

  activityModal.classList.remove("show");
  activityModal.setAttribute("aria-hidden", "true");

  document.body.classList.remove("modal-open");

}


/* 宝箱をクリック */

document.querySelectorAll(".activity-card").forEach(card => {

  const trigger =
    card.querySelector(".activity-image");

  if (!trigger) return;

  trigger.addEventListener("click", () => {
    openActivityModal(card);
  });

  trigger.addEventListener("keydown", event => {

    if (
      event.key === "Enter" ||
      event.key === " "
    ) {
      event.preventDefault();
      openActivityModal(card);
    }

  });

});


/* ポップアップ閉じるボタン */

if (activityModalClose) {

  activityModalClose.addEventListener(
    "click",
    closeActivityModal
  );

}


/* ポップアップ外側をクリック */

if (activityModal) {

  activityModal.addEventListener("click", event => {

    if (event.target === activityModal) {
      closeActivityModal();
    }

  });

}


/* =========================
   PNG拡大表示
========================= */

const imageViewer =
  document.getElementById("imageViewer");

const imageViewerImage =
  document.getElementById("imageViewerImage");

const imageViewerClose =
  document.getElementById("imageViewerClose");


/* ポップアップ内の画像をクリック */

if (activityModalImage) {

  activityModalImage.addEventListener("click", () => {

    if (!imageViewer || !imageViewerImage) return;

    imageViewerImage.src =
      activityModalImage.src;

    imageViewerImage.alt =
      activityModalImage.alt;

    imageViewer.classList.add("show");

    imageViewer.setAttribute("aria-hidden", "false");

  });

}


/* 拡大画像を閉じる */

function closeImageViewer() {

  if (!imageViewer) return;

  imageViewer.classList.remove("show");

  imageViewer.setAttribute("aria-hidden", "true");

}


/* ×ボタン */

if (imageViewerClose) {

  imageViewerClose.addEventListener(
    "click",
    closeImageViewer
  );

}


/* 拡大画像の外側をクリック */

if (imageViewer) {

  imageViewer.addEventListener("click", event => {

    if (event.target === imageViewer) {
      closeImageViewer();
    }

  });

}


/* =========================
   ESCキー
========================= */

document.addEventListener("keydown", event => {

  if (event.key === "Escape") {

    closeImageViewer();
    closeActivityModal();

  }

});


/* =========================
   ページ切り替え：波
========================= */

const pageTransition =
  document.querySelector(".page-transition");

const pageMenuLinks =
  document.querySelectorAll(".menu a");

const pageReducedMotion =
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let pageTransitioning = false;


/* メニュークリック */

pageMenuLinks.forEach(link => {

  link.addEventListener("click", event => {

    const href =
      link.getAttribute("href");

    if (!href) return;

    /* 通常の別タブ操作などは妨げない */

    if (
      event.button !== 0 ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.metaKey ||
      link.target === "_blank" ||
      link.hasAttribute("download")
    ) {
      return;
    }

    const destination =
      new URL(href, location.href);

    /* 外部サイトには演出を適用しない */

    if (destination.origin !== location.origin) return;

    /* 動きを減らす設定なら通常移動 */

    if (pageReducedMotion || !pageTransition) return;

    event.preventDefault();

    /* 連続クリック防止 */

    if (pageTransitioning) return;

    pageTransitioning = true;

    /* スマホメニューを閉じる */

    const menu =
      document.getElementById("menu");

    if (menu) {
      menu.classList.remove("active");
    }

    /* 移動先に演出を引き継ぐ */

    try {
      sessionStorage.setItem("kt-trans", "wave");
    } catch (e) {}

    /* 波のアニメーション開始 */

    document.documentElement.classList.add("page-leave-wave");

    /* 波が画面を覆ったら移動 */

    setTimeout(() => {
      location.href = destination.href;
    }, 760);

  });

});


/* =========================
   移動先：波を画面外へ流す
========================= */

if (
  document.documentElement.classList.contains("page-enter-wave")
) {

  const wave =
    document.querySelector(".page-wave");

  if (wave) {

    wave.addEventListener("animationend", event => {

      if (event.animationName === "pageWaveOut") {

        document.documentElement.classList.remove("page-enter-wave");

      }

    }, { once: true });

  }

}
