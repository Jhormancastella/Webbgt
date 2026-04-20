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
let sortBy = "default";

const t = (key) => translations[state.currentLang]?.[key] || key;

function getUrlParams() {
  const params = new URLSearchParams(window.location.search);
  return {
    brand: params.get("brand") || "all",
  };
}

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

function renderBrandFilters() {
  const container = document.querySelector(".brand-filters");
  if (!container) return;

  container.innerHTML = "";
  
  const allBtn = document.createElement("button");
  allBtn.className = `filter-btn ${selectedBrand === "all" ? "active" : ""}`;
  allBtn.dataset.brand = "all";
  allBtn.innerHTML = `<i class="fas fa-th-large"></i> <span>${t("all_brands") || "Todas"}</span>`;
  container.appendChild(allBtn);

  BRANDS.forEach((brand) => {
    const btn = document.createElement("button");
    btn.className = `filter-btn ${selectedBrand === brand.id ? "active" : ""}`;
    btn.dataset.brand = brand.id;
    btn.innerHTML = `<img src="${brand.logo}" alt="${brand.name}" onerror="this.style.display='none'"> <span>${brand.name}</span>`;
    container.appendChild(btn);
  });
}

function parsePrice(precio) {
  const numStr = String(precio).replace(/[$.\s]/g, "");
  return parseInt(numStr) || 0;
}

function sortProducts(products) {
  const sorted = [...products];
  switch (sortBy) {
    case "price-asc":
      return sorted.sort((a, b) => parsePrice(a.precio) - parsePrice(b.precio));
    case "price-desc":
      return sorted.sort((a, b) => parsePrice(b.precio) - parsePrice(a.precio));
    case "name-asc":
      return sorted.sort((a, b) => a.nombre.localeCompare(b.nombre));
    default:
      return sorted;
  }
}

function renderCatalogo() {
  const container = document.getElementById("productosContainer");
  if (!container) return;

  let productosFiltrados;
  if (selectedBrand === "all") {
    productosFiltrados = [...state.productos];
  } else {
    productosFiltrados = state.productos.filter(
      (prod) => inferBrandFromProduct(prod) === selectedBrand
    );
  }

  productosFiltrados = sortProducts(productosFiltrados);

  if (productosFiltrados.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <i class="fas fa-box-open"></i>
        <p>${state.currentLang === "en" ? "No products available" : "No hay productos disponibles"}</p>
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

function updatePageTitle() {
  const titleEl = document.getElementById("pageTitle");
  const titleSpan = titleEl?.querySelector("span");
  if (!titleSpan) return;

  if (selectedBrand === "all") {
    titleSpan.textContent = t("full_catalog") || "Catálogo Completo";
  } else {
    const brand = BRANDS.find((b) => b.id === selectedBrand);
    const brandName = brand ? brand.name : selectedBrand;
    titleSpan.textContent = state.currentLang === "en" ? `${brandName} Products` : `${brandName}`;
  }
}

function openWhatsApp(nombre, precio) {
  const mensaje =
    state.currentLang === "en"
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

  document.getElementById("currentYear").textContent = new Date().getFullYear();
  renderBrandFilters();
  updatePageTitle();
  renderCatalogo();
  updateFooterContact();

  saveState(state);
  if (showFeedback) {
    showToast(lang === "en" ? "Language updated" : "Idioma actualizado");
  }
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

    const isValid =
      email === state.config.adminEmail && password === state.config.adminPassword;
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

  document.querySelector(".brand-filters")?.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    selectedBrand = btn.dataset.brand;
    
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    
    updatePageTitle();
    renderCatalogo();
  });

  const sortSelect = document.getElementById("sortSelect");
  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      sortBy = e.target.value;
      renderCatalogo();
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
  const params = getUrlParams();
  selectedBrand = params.brand;

  bindEvents();
  initLogin();
  renderBrandFilters();
  updatePageTitle();
  renderCatalogo();
  updateFooterContact();
  setLanguage(state.currentLang, false);
  document.getElementById("currentYear").textContent = new Date().getFullYear();
}

document.addEventListener("DOMContentLoaded", init);