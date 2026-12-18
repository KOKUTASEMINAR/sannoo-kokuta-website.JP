
/* =========================
   お問い合わせフォーム
========================= */

const contactForm =
  document.getElementById("contactForm");

const formNotice =
  document.getElementById("formNotice");

if (contactForm) {

  contactForm.addEventListener("submit", (e) => {

    e.preventDefault();

    formNotice.textContent =
      "現在、メール送信機能は準備中です。";

  });

}


/* =========================
   Instagram
========================= */

const instagramLink =
  document.getElementById("instagramLink");

if (instagramLink) {

  instagramLink.addEventListener("click", (e) => {

    if (instagramLink.getAttribute("href") === "#") {
      e.preventDefault();
    }

  });

}


/* =========================
   Google MAP
========================= */

const mapLink =
  document.getElementById("mapLink");

if (mapLink) {

  mapLink.addEventListener("click", (e) => {

    if (mapLink.getAttribute("href") === "#") {
      e.preventDefault();
    }

  });

}
