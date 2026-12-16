(function () {
  const IG_URL = "https://www.instagram.com/lecosedimati.lab/";
  const pieces = Array.isArray(window.MATI_PIECES) ? window.MATI_PIECES : [];

  const state = {
    lang: "it",
    hallDark: false,
    filters: {
      showroom: "all",
      gallery: "all"
    }
  };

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
      galleryTitle: "Art Gallery",
      galleryDesc: "Oggetti per la casa, murales, creazioni artigianali e tele esposte.",
      hallEyebrow: "Quadri & Tele",
      hallTitle: "Exhibition Hall",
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
      categories: {
        bags: "Borse",
        apparel: "Abbigliamento",
        decor: "Home Decor",
        murals: "Murales",
        painting: "Dipinti"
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
      galleryTitle: "Art Gallery",
      galleryDesc: "Home decor, murals, handcrafted pieces, and paintings on view.",
      hallEyebrow: "Paintings & Canvases",
      hallTitle: "Exhibition Hall",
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
      categories: {
        bags: "Bags",
        apparel: "Apparel",
        decor: "Home Decor",
        murals: "Murals",
        painting: "Paintings"
      }
    }
  };

  function t(key) {
    return UI_TEXT[state.lang][key] || UI_TEXT.it[key] || "";
  }

  function categoryLabel(cat) {
    return (UI_TEXT[state.lang].categories && UI_TEXT[state.lang].categories[cat]) || cat;
  }

  function getPieceImage(piece) {
    if (piece.category === "painting") {
      if (state.hallDark) {
        return piece.imageDark || piece.imageLight || piece.image || "";
      }
      return piece.imageLight || piece.imageDark || piece.image || "";
    }
    return piece.image || piece.imageLight || piece.imageDark || "";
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

  function renderFilters(groupName, availableCategories) {
    const container = document.querySelector(`[data-filter-group="${groupName}"]`);
    if (!container) return;

    const current = state.filters[groupName];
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

    // Showroom
    const showroomAll = activePieces.filter((p) => p.section === "showroom");
    const showroomCats = [...new Set(showroomAll.map((p) => p.category))];
    renderFilters("showroom", showroomCats);

    const showroomFiltered =
      state.filters.showroom === "all"
        ? showroomAll
        : showroomAll.filter((p) => p.category === state.filters.showroom);

    const showroomGrid = document.getElementById("showroom-grid");
    showroomGrid.innerHTML = "";
    showroomFiltered.forEach((piece) => showroomGrid.appendChild(createCard(piece)));

    // Art Gallery (non-painting items) + Exhibition Hall (paintings)
    const galleryNonPaintings = activePieces.filter(
      (p) => p.section === "gallery" && p.category !== "painting"
    );
    const galleryCats = [...new Set(galleryNonPaintings.map((p) => p.category))];
    renderFilters("gallery", galleryCats);

    const galleryFiltered =
      state.filters.gallery === "all"
        ? galleryNonPaintings
        : galleryNonPaintings.filter((p) => p.category === state.filters.gallery);

    const galleryGrid = document.getElementById("gallery-grid");
    galleryGrid.innerHTML = "";
    galleryFiltered.forEach((piece) => galleryGrid.appendChild(createCard(piece)));

    // Exhibition Hall
    const hallEl = document.getElementById("exhibition-hall");
    hallEl.classList.toggle("hall--dark", state.hallDark);
    hallEl.classList.toggle("hall--light", !state.hallDark);

    const toggleBtn = document.getElementById("wall-mode-toggle");
    toggleBtn.setAttribute("aria-pressed", String(state.hallDark));

    const paintings = activePieces.filter(
      (p) => p.section === "gallery" && p.category === "painting"
    );
    const hallGrid = document.getElementById("hall-grid");
    hallGrid.innerHTML = "";
    paintings.forEach((piece) => hallGrid.appendChild(createCard(piece)));
  }

  function openModal(piece) {
    const modal = document.getElementById("piece-modal");
    const titleText = (piece.title && (piece.title[state.lang] || piece.title.it)) || "";
    const summaryText = (piece.summary && (piece.summary[state.lang] || piece.summary.it)) || "";
    const metaText = (piece.meta && (piece.meta[state.lang] || piece.meta.it)) || "";

    document.getElementById("modal-image").src = getPieceImage(piece);
    document.getElementById("modal-image").alt = titleText;
    document.getElementById("modal-category").textContent = categoryLabel(piece.category);
    document.getElementById("modal-title").textContent = titleText;
    document.getElementById("modal-desc").textContent = summaryText;
    document.getElementById("modal-meta").textContent = metaText;
    document.getElementById("modal-ig-link").textContent = t("inquirePiece");

    modal.hidden = false;
  }

  function closeModal() {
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
