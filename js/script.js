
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

  /* ナビ */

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

    // 再生済みなら完全に非表示
    opening.style.display = "none";
    opening.setAttribute("aria-hidden", "true");

  } else {

    // 初回再生を記録
    sessionStorage.setItem("openingPlayed", "true");

    // 文字アニメーション終了後にフェードアウト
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
