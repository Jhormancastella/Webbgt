import {
  loadState,
  saveState,
  translations,
  inferBrandFromProduct,
  setAdminSession,
  buildMapEmbedUrl,
  BRANDS,
  getTheme,
  applyTheme,
  toggleTheme,
} from "./shared.js";

let state = loadState();
let selectedBrand = "all";
let currentIndex = 0;
let autoInterval;

const t = (key) => translations[state.currentLang]?.[key] || key;

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

function updateFooterContact() {
  const addressEl = document.getElementById("footerAddress");
  const phoneEl = document.getElementById("footerPhone");
  if (addressEl) addressEl.textContent = state.direccion;
  if (phoneEl) {
    const strong = phoneEl.querySelector("strong");
    if (strong) strong.textContent = `+57 ${state.whatsappNumber}`;
    phoneEl.href = `https://wa.me/57${state.whatsappNumber}`;
  }
}

function updateSloganUI() {
  const sloganDisplay = document.getElementById("sloganDisplay");
  if (sloganDisplay) sloganDisplay.textContent = state.slogan;
}

function updateGoogleMap() {
  const frame = document.querySelector(".map-container iframe");
  if (!frame) return;
  frame.src = buildMapEmbedUrl(state.config.mapCoords);
}

function renderBrandsCarousel() {
  const container = document.getElementById("brandsCarousel");
  if (!container) return;

  // Crear los items una vez
  function makeItem(brand) {
    const el = document.createElement("div");
    el.className = "brand-item";
    el.dataset.brand = brand.id;
    el.innerHTML = `
      <div class="brand-logo">
        <img src="${brand.logo}" alt="${brand.name}" style="pointer-events:none;" onerror="this.src='https://placehold.co/80x80/333/white?text=${brand.name.charAt(0)}';">
      </div>
      <div class="brand-name" style="pointer-events:none;">${brand.name}</div>
    `;
    return el;
  }

  // Envolver en un track que se anima, duplicado para loop infinito
  container.innerHTML = "";
  const track = document.createElement("div");
  track.className = "brands-track";

  // Set original + copia para loop seamless
  BRANDS.forEach(b => track.appendChild(makeItem(b)));
  BRANDS.forEach(b => {
    const clone = makeItem(b);
    clone.setAttribute("aria-hidden", "true");
    track.appendChild(clone);
  });

  container.appendChild(track);

  // Pausar al hover
  container.addEventListener("mouseenter", () => track.style.animationPlayState = "paused");
  container.addEventListener("mouseleave", () => track.style.animationPlayState = "running");
}

function renderCatalogo() {
  const container = document.getElementById("productosContainer");
  if (!container) return;

  let productosFiltrados;
  if (selectedBrand === "all") {
    const topProducts = [];
    const seenBrands = new Set();
    for (const prod of state.productos) {
      const brand = inferBrandFromProduct(prod);
      if (!seenBrands.has(brand)) {
        seenBrands.add(brand);
        topProducts.push(prod);
      }
      if (topProducts.length >= 10) break;
    }
    for (const prod of state.productos) {
      const brand = inferBrandFromProduct(prod);
      if (seenBrands.has(brand)) {
        const alreadyIn = topProducts.find(p => inferBrandFromProduct(p) === brand);
        if (alreadyIn && alreadyIn.id !== prod.id) {
          topProducts.push(prod);
          seenBrands.add(brand + "_2");
          break;
        }
      }
    }
    productosFiltrados = topProducts.slice(0, 10);
  } else {
    productosFiltrados = state.productos.filter((prod) => inferBrandFromProduct(prod) === selectedBrand);
  }

  if (productosFiltrados.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <i class="fas fa-box-open"></i>
        <p>${state.currentLang === "en" ? "No products available for this brand" : "No hay productos disponibles para esta marca"}</p>
      </div>
    `;
    return;
  }

  container.innerHTML = "";
  productosFiltrados.forEach((prod) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-img">
        <img src="${prod.imagen || "https://placehold.co/400x300?text=Producto"}" alt="${prod.nombre}" onerror="this.src='https://placehold.co/400x300/94a3b8/white?text=Sin+imagen'; this.onerror=null;">
      </div>
      <div class="product-info">
        <div class="product-title">${prod.nombre}</div>
        <div class="product-price">${prod.precio}</div>
        <div class="product-desc">${prod.descripcion || ""}</div>
        <button class="btn-whatsapp" data-product-name="${prod.nombre}" data-product-price="${prod.precio}">
          <i class="fab fa-whatsapp"></i> ${t("consult_whatsapp")}
        </button>
      </div>
    `;
    container.appendChild(card);
  });
}

function updateCatalogTitle() {
  const titleEl = document.getElementById("catalogTitle");
  const viewAllBtn = document.getElementById("viewAllBtn");
  if (!titleEl || !viewAllBtn) return;

  // El botón "Ver catálogo" siempre visible en index
  viewAllBtn.style.display = "inline-flex";

  if (selectedBrand === "all") {
    titleEl.textContent = t("featured_title") || (state.currentLang === "en" ? "Featured Products" : "Nuestros destacados");
  } else {
    const brand = BRANDS.find(b => b.id === selectedBrand);
    const brandName = brand ? brand.name : selectedBrand;
    titleEl.textContent = state.currentLang === "en" ? `${brandName} Products` : `${brandName}`;
  }
}

function openWhatsApp(nombre, precio) {
  const mensaje = state.currentLang === "en"
    ? `Hi! I'm visiting Cel Bogotá website. I'm interested in: ${nombre} (${precio}). Could you give me more info?`
    : `Hola, vengo desde la web Cel Bogotá. Me interesa: ${nombre} (${precio}). ¿Podrían darme más información?`;
  const url = `https://wa.me/57${state.whatsappNumber}?text=${encodeURIComponent(mensaje)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

function setLanguage(lang, showFeedback = true) {
  state.currentLang = lang;

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (translations[lang]?.[key]) el.textContent = translations[lang][key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (translations[lang]?.[key]) el.placeholder = translations[lang][key];
  });

  document.getElementById("currentYear").textContent = new Date().getFullYear();
  renderCatalogo();
  updateFooterContact();
  updateSloganUI();

  saveState(state);
  if (showFeedback) {
    showToast(lang === "en" ? "Language updated" : "Idioma actualizado");
  }
}

function startCarouselAnimation(track) {
  currentIndex = 0;
  if (autoInterval) clearInterval(autoInterval);

  const slidesCount = track.children.length;
  if (slidesCount <= 1) return;

  autoInterval = setInterval(() => {
    currentIndex += 1;
    track.style.transition = "transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)";
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    if (currentIndex === slidesCount - 1) {
      setTimeout(() => {
        track.style.transition = "none";
        currentIndex = 0;
        track.style.transform = "translateX(0)";
      }, 700);
    }
  }, 3500);
}

function buildCarousel() {
  const track = document.getElementById("carouselTrack");
  if (!track) return;

  track.innerHTML = "";
  const images = state.carruselImagenes.length > 0
    ? state.carruselImagenes
    : ["https://placehold.co/1200x400/667eea/white?text=Cel+Bogota"];

  images.forEach((url, i) => {
    const slide = document.createElement("div");
    slide.className = "carousel-slide";
    slide.innerHTML = `<img src="${url}" alt="Banner ${i + 1}" loading="lazy" onerror="this.src='https://placehold.co/1200x400/94a3b8/white?text=Imagen+no+disponible'">`;
    track.appendChild(slide);
  });

  if (track.children.length > 0) {
    track.appendChild(track.children[0].cloneNode(true));
  }

  startCarouselAnimation(track);
}

function initLogin() {
  const loginModal = document.getElementById("loginModal");
  const adminLockBtn = document.getElementById("adminLockBtn");
  const closeLoginBtn = document.getElementById("closeLoginBtn");
  const loginForm = document.getElementById("loginForm");
  const loginError = document.getElementById("loginError");

  const closeModal = () => {
    loginModal.style.display = "none";
    loginError.style.display = "none";
    loginForm.reset();
  };

  adminLockBtn?.addEventListener("click", () => {
    loginModal.style.display = "flex";
    loginError.style.display = "none";
  });

  closeLoginBtn?.addEventListener("click", closeModal);

  window.addEventListener("click", (e) => {
    if (e.target === loginModal) closeModal();
  });

  loginForm?.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("adminEmail").value.trim();
    const password = document.getElementById("adminPassword").value.trim();

    const isValid = email === state.config.adminEmail && password === state.config.adminPassword;
    if (!isValid) {
      loginError.style.display = "block";
      return;
    }

    setAdminSession(true);
    closeModal();
    window.location.href = "admin.html";
  });
}

function bindEvents() {
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
  });

  document.getElementById("themeToggleBtn")?.addEventListener("click", toggleTheme);

  document.getElementById("brandsCarousel")?.addEventListener("click", (e) => {
    const brandItem = e.target.closest(".brand-item");
    if (!brandItem) return;
    const brand = brandItem.dataset.brand;
    window.location.href = `catalog.html?brand=${brand}`;
  });

  const viewAllBtn = document.getElementById("viewAllBtn");
  if (viewAllBtn) {
    viewAllBtn.addEventListener("click", () => {
      window.location.href = "catalog.html";
    });
  }

  document.getElementById("productosContainer")?.addEventListener("click", (e) => {
    const button = e.target.closest(".btn-whatsapp");
    if (!button) return;
    openWhatsApp(button.dataset.productName, button.dataset.productPrice);
  });
}

function init() {
  applyTheme(getTheme());
  bindEvents();
  initLogin();
  renderBrandsCarousel();
  renderCatalogo();
  updateSloganUI();
  updateFooterContact();
  updateGoogleMap();
  updateCatalogTitle();
  buildCarousel();
  setLanguage(state.currentLang, false);
  document.getElementById("currentYear").textContent = new Date().getFullYear();
}

document.addEventListener("DOMContentLoaded", init);
