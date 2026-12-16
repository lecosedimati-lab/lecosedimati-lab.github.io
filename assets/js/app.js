(function () {
  const IG_URL = "https://www.instagram.com/lecosedimati.lab/";
  const pieces = Array.isArray(window.MATI_PIECES) ? window.MATI_PIECES : [];

  const state = {
    lang: "it",
    hallDark: false,
    filters: {
      showroom: "all",
      "home-decor": "all"
    }
  };

  let modalPiece = null;
  let modalImageIndex = 0;

  const UI_TEXT = {
    it: {
      navShowroom: "Showroom",
      navGallery: "Art Gallery",
      navInquiry: "Inquire",
      heroSubtitle: "Atelier artigianale tra moda, pittura, murales e oggetti fatti a mano.",
      ctaShowroom: "Esplora lo Showroom",
      ctaGallery: "Visita la Gallery",
      introEyebrow: "Il Progetto",
      introTitle: "Pezzi unici nati dalle mani, senza vendita diretta.",
      introBody:
        "Questo spazio raccoglie ciò che creo in laboratorio: capi e borse nello Showroom, e opere pittoriche, murales e creazioni per la casa nella Art Gallery. Ogni pezzo è pensato per essere osservato, raccontato e richiesto su misura scrivendo su Instagram.",
      showroomEyebrow: "Moda & Accessori",
      showroomTitle: "Showroom",
      showroomDesc: "Borse, cucito e capi artigianali realizzati in piccole serie o pezzi unici.",
      galleryEyebrow: "Decor, Murales & Arte",
      galleryTitle: "Home Decor & Gallery",
      galleryDesc: "Creazioni per la casa, bambole artigianali e oggetti fatti a mano.",
      hallEyebrow: "Quadri, Iuta & Tele",
      hallTitle: "Art Gallery & Exhibition Hall",
      hallDesc: "Passa dalla parete chiara a quella nera per osservare i dipinti con diversa luce.",
      wallToggleToDark: "Parete Nera",
      wallToggleToLight: "Parete Chiara",
      inquiryEyebrow: "Richieste & Dietro le Quinte",
      inquiryTitle: "Parliamo su Instagram",
      inquiryBody:
        "Non c'è carrello né acquisto diretto sul sito. Per informazioni, opere disponibili o lavori su commissione, scrivimi su @lecosedimati.lab dove condivido anche il dietro le quinte del laboratorio.",
      inquiryCta: "Visita @lecosedimati.lab su Instagram",
      footerNote: "Atelier artigianale · @lecosedimati.lab",
      detailsBtn: "Dettagli",
      igShort: "Chiedi su IG",
      inquirePiece: "Chiedi info su Instagram",
      filterAll: "Tutti",
      viewPrefix: "Vista",
      categories: {
        coffa: "Coffe",
        doll: "Bambole",
        painting: "Dipinti",
        "textile-art": "Opere su Iuta",
        bags: "Borse",
        apparel: "Abbigliamento",
        decor: "Home Decor",
        murals: "Murales"
      }
    },
    en: {
      navShowroom: "Showroom",
      navGallery: "Art Gallery",
      navInquiry: "Inquire",
      heroSubtitle: "Handmade studio across fashion, painting, murals, and craft objects.",
      ctaShowroom: "Explore Showroom",
      ctaGallery: "Visit Art Gallery",
      introEyebrow: "The Project",
      introTitle: "Handmade works to explore—no direct checkout.",
      introBody:
        "This space brings together what I craft in the studio: bags and garments in the Showroom, and paintings, murals, and home creations in the Art Gallery. Each piece is here to be viewed, shared, and inquired about via Instagram.",
      showroomEyebrow: "Fashion & Apparel",
      showroomTitle: "Showroom",
      showroomDesc: "Bags, sewn pieces, and garments crafted in small runs or one-off editions.",
      galleryEyebrow: "Decor, Murals & Craft",
      galleryTitle: "Home Decor & Gallery",
      galleryDesc: "Home creations, handmade dolls, and crafted pieces.",
      hallEyebrow: "Paintings, Jute & Canvases",
      hallTitle: "Art Gallery & Exhibition Hall",
      hallDesc: "Switch between the light wall and black wall to see how each painting reads.",
      wallToggleToDark: "Black Wall",
      wallToggleToLight: "Light Wall",
      inquiryEyebrow: "Inquiries & Behind the Scenes",
      inquiryTitle: "Connect on Instagram",
      inquiryBody:
        "There is no cart or direct checkout on this site. For availability, sizing, or commissions, message @lecosedimati.lab where I also share studio process and behind-the-scenes posts.",
      inquiryCta: "Visit @lecosedimati.lab on Instagram",
      footerNote: "Handmade studio · @lecosedimati.lab",
      detailsBtn: "Details",
      igShort: "Ask on IG",
      inquirePiece: "Inquire on Instagram",
      filterAll: "All",
      viewPrefix: "View",
      categories: {
        coffa: "Coffa Bags",
        doll: "Dolls",
        painting: "Paintings",
        "textile-art": "Jute Works",
        bags: "Bags",
        apparel: "Apparel",
        decor: "Home Decor",
        murals: "Murals"
      }
    }
  };

  function t(key) {
    return UI_TEXT[state.lang][key] || UI_TEXT.it[key] || "";
  }

  function categoryLabel(cat) {
    return (UI_TEXT[state.lang].categories && UI_TEXT[state.lang].categories[cat]) || cat;
  }

  function getPieceImages(piece) {
    if (Array.isArray(piece.images) && piece.images.length > 0) {
      return piece.images.filter(Boolean);
    }
    const list = [];
    if (piece.image) list.push(piece.image);
    if (piece.imageLight && !list.includes(piece.imageLight)) list.push(piece.imageLight);
    if (piece.imageDark && !list.includes(piece.imageDark)) list.push(piece.imageDark);
    if (piece.imageAlt && !list.includes(piece.imageAlt)) list.push(piece.imageAlt);
    if (piece.imageDetail && !list.includes(piece.imageDetail)) list.push(piece.imageDetail);
    return list;
  }

  function getPieceImage(piece) {
    if (piece.imageLight || piece.imageDark) {
      if (state.hallDark) {
        return piece.imageDark || piece.imageLight || piece.image || "";
      }
      return piece.imageLight || piece.imageDark || piece.image || "";
    }
    const imgs = getPieceImages(piece);
    return imgs[0] || "";
  }

  function applyStaticTranslations() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key === "wallToggleToDark") {
        el.textContent = state.hallDark ? t("wallToggleToLight") : t("wallToggleToDark");
        return;
      }
      const val = t(key);
      if (val) el.textContent = val;
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-lang") === state.lang);
    });
  }

  function getFilterContainer(groupName) {
    return (
      document.querySelector(`[data-filter-group="${groupName}"]`) ||
      (groupName === "home-decor" ? document.querySelector('[data-filter-group="gallery"]') : null)
    );
  }

  function renderFilters(groupName, availableCategories) {
    const container = getFilterContainer(groupName);
    if (!container) return;

    const current = state.filters[groupName] || "all";
    const cats = ["all", ...availableCategories];

    container.innerHTML = "";
    cats.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-btn" + (current === cat ? " is-active" : "");
      btn.textContent = cat === "all" ? t("filterAll") : categoryLabel(cat);
      btn.addEventListener("click", () => {
        state.filters[groupName] = cat;
        renderAll();
      });
      container.appendChild(btn);
    });
  }

  function createCard(piece) {
    const article = document.createElement("article");
    article.className = "piece-card";

    const titleText = (piece.title && (piece.title[state.lang] || piece.title.it)) || "";
    const summaryText = (piece.summary && (piece.summary[state.lang] || piece.summary.it)) || "";
    const imgSrc = getPieceImage(piece);

    const frame = document.createElement("div");
    frame.className = "piece-frame";
    const img = document.createElement("img");
    img.src = imgSrc;
    img.alt = titleText;
    img.loading = "lazy";
    frame.appendChild(img);

    const content = document.createElement("div");
    content.className = "piece-content";

    const h3 = document.createElement("h3");
    h3.className = "piece-title";
    h3.textContent = titleText;

    const p = document.createElement("p");
    p.className = "piece-summary";
    p.textContent = summaryText;

    const actions = document.createElement("div");
    actions.className = "piece-actions";

    const detailBtn = document.createElement("button");
    detailBtn.type = "button";
    detailBtn.className = "link-btn";
    detailBtn.textContent = t("detailsBtn");
    detailBtn.addEventListener("click", () => openModal(piece));

    const igLink = document.createElement("a");
    igLink.className = "link-ig";
    igLink.href = IG_URL;
    igLink.target = "_blank";
    igLink.rel = "noopener noreferrer";
    igLink.textContent = t("igShort");

    actions.appendChild(detailBtn);
    actions.appendChild(igLink);

    content.appendChild(h3);
    content.appendChild(p);
    content.appendChild(actions);

    article.appendChild(frame);
    article.appendChild(content);
    return article;
  }

  function renderAll() {
    applyStaticTranslations();

    const activePieces = pieces.filter((p) => p.active !== false);

    // 1. Showroom (assets/images/pieces/showroom/)
    const showroomAll = activePieces.filter((p) => p.section === "showroom");
    const showroomCats = [...new Set(showroomAll.map((p) => p.category).filter(Boolean))];
    if (!showroomCats.includes(state.filters.showroom)) {
      state.filters.showroom = "all";
    }
    renderFilters("showroom", showroomCats);

    const showroomFiltered =
      state.filters.showroom === "all"
        ? showroomAll
        : showroomAll.filter((p) => p.category === state.filters.showroom);

    const showroomGrid = document.getElementById("showroom-grid");
    if (showroomGrid) {
      showroomGrid.innerHTML = "";
      showroomFiltered.forEach((piece) => showroomGrid.appendChild(createCard(piece)));
    }

    // 2. Home Decor (assets/images/pieces/home-decor/)
    const decorAll = activePieces.filter((p) => p.section === "home-decor");
    const decorCats = [...new Set(decorAll.map((p) => p.category).filter(Boolean))];
    if (!decorCats.includes(state.filters["home-decor"])) {
      state.filters["home-decor"] = "all";
    }
    renderFilters("home-decor", decorCats);

    const decorFiltered =
      state.filters["home-decor"] === "all"
        ? decorAll
        : decorAll.filter((p) => p.category === state.filters["home-decor"]);

    const galleryGrid = document.getElementById("gallery-grid");
    if (galleryGrid) {
      galleryGrid.innerHTML = "";
      decorFiltered.forEach((piece) => galleryGrid.appendChild(createCard(piece)));
    }

    // 3. Art Gallery / Exhibition Hall (assets/images/pieces/art-gallery/)
    const hallEl = document.getElementById("exhibition-hall");
    if (hallEl) {
      hallEl.classList.toggle("hall--dark", state.hallDark);
      hallEl.classList.toggle("hall--light", !state.hallDark);
    }

    const toggleBtn = document.getElementById("wall-mode-toggle");
    if (toggleBtn) {
      toggleBtn.setAttribute("aria-pressed", String(state.hallDark));
    }

    const artGalleryPieces = activePieces.filter((p) => p.section === "art-gallery");
    const hallGrid = document.getElementById("hall-grid");
    if (hallGrid) {
      hallGrid.innerHTML = "";
      artGalleryPieces.forEach((piece) => hallGrid.appendChild(createCard(piece)));
    }

    if (modalPiece && !document.getElementById("piece-modal").hidden) {
      updateModalImage();
    }
  }

  function renderModalVariants(piece, imgs) {
    const modal = document.getElementById("piece-modal");
    let switcher = modal.querySelector(".modal-variants");
    if (imgs.length <= 1) {
      if (switcher) switcher.remove();
      return;
    }

    if (!switcher) {
      switcher = document.createElement("div");
      switcher.className = "modal-variants";
      const modalImg = document.getElementById("modal-image");
      modalImg.insertAdjacentElement("afterend", switcher);
    }

    switcher.innerHTML = "";
    imgs.forEach((_, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-btn" + (idx === modalImageIndex ? " is-active" : "");
      btn.textContent = `${t("viewPrefix")} ${idx + 1}`;
      btn.addEventListener("click", () => {
        modalImageIndex = idx;
        updateModalImage();
      });
      switcher.appendChild(btn);
    });
  }

  function updateModalImage() {
    if (!modalPiece) return;
    const titleText = (modalPiece.title && (modalPiece.title[state.lang] || modalPiece.title.it)) || "";
    const imgs = getPieceImages(modalPiece);
    const activeSrc =
      imgs[modalImageIndex] !== undefined ? imgs[modalImageIndex] : getPieceImage(modalPiece);

    const imgEl = document.getElementById("modal-image");
    imgEl.src = activeSrc;
    imgEl.alt = titleText;
    renderModalVariants(modalPiece, imgs);
  }

  function openModal(piece) {
    modalPiece = piece;
    const imgs = getPieceImages(piece);
    const preferredSrc = getPieceImage(piece);
    const foundIndex = imgs.indexOf(preferredSrc);
    modalImageIndex = foundIndex >= 0 ? foundIndex : 0;

    const modal = document.getElementById("piece-modal");
    const titleText = (piece.title && (piece.title[state.lang] || piece.title.it)) || "";
    const summaryText = (piece.summary && (piece.summary[state.lang] || piece.summary.it)) || "";
    const metaText = (piece.meta && (piece.meta[state.lang] || piece.meta.it)) || "";

    document.getElementById("modal-category").textContent = categoryLabel(piece.category);
    document.getElementById("modal-title").textContent = titleText;
    document.getElementById("modal-desc").textContent = summaryText;
    document.getElementById("modal-meta").textContent = metaText;
    document.getElementById("modal-ig-link").textContent = t("inquirePiece");

    updateModalImage();
    modal.hidden = false;
  }

  function closeModal() {
    modalPiece = null;
    document.getElementById("piece-modal").hidden = true;
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lang = btn.getAttribute("data-lang");
      renderAll();
    });
  });

  document.getElementById("wall-mode-toggle").addEventListener("click", () => {
    state.hallDark = !state.hallDark;
    renderAll();
  });

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  renderAll();
})();
