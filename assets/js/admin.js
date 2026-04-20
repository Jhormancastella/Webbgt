import {
  loadState,
  saveState,
  inferBrandFromProduct,
  setAdminSession,
  isAdminSession,
  DEFAULT_STATE,
  DEFAULT_BRANDS,
  BRANDS,
  getTheme,
  applyTheme,
} from "./shared.js";

if (!isAdminSession()) {
  window.location.href = "index.html";
}

// Aplicar tema guardado inmediatamente
applyTheme(getTheme());

let state = loadState();
let editIndex = null;

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2800);
}

function q(id) {
  return document.getElementById(id);
}

function syncAndNotify(msg) {
  saveState(state);
  showToast(msg);
}

function populateMarcaSelect() {
  const sel = q("prodMarca");
  if (!sel) return;
  const current = sel.value;
  sel.innerHTML = '<option value="auto">Auto detectar</option>';
  state.marcas.forEach(b => {
    const opt = document.createElement("option");
    opt.value = b.id;
    opt.textContent = b.name;
    sel.appendChild(opt);
  });
  if (current) sel.value = current;
}

// ========== MARCAS ==========
let editMarcaIndex = null;

function renderMarcasList() {
  const container = q("listaMarcasAdmin");
  if (!container) return;

  if (!state.marcas.length) {
    container.innerHTML = '<div class="empty-state"><i class="fas fa-tags"></i><p>No hay marcas</p></div>';
    return;
  }

  container.innerHTML = "";
  state.marcas.forEach((marca, idx) => {
    const row = document.createElement("div");
    row.className = "admin-product-item";
    row.innerHTML = `
      <div class="admin-product-head">
        <img src="${marca.logo}" alt="${marca.name}" style="width:48px;height:48px;object-fit:contain;background:#f1f5f9;border-radius:10px;padding:6px;" onerror="this.src='https://placehold.co/48x48/94a3b8/white?text=${marca.name.charAt(0)}'">
        <div>
          <strong>${marca.name}</strong>
          <p style="font-size:0.8rem;color:var(--text-muted);">ID: ${marca.id}</p>
        </div>
      </div>
      <div class="admin-product-actions">
        <button class="btn-edit" data-marca-edit="${idx}"><i class="fas fa-pen"></i> Editar</button>
        <button class="btn-delete" data-marca-del="${idx}"><i class="fas fa-trash"></i> Eliminar</button>
      </div>
    `;
    container.appendChild(row);
  });
}

function loadMarcaToForm(idx) {
  const marca = state.marcas[idx];
  if (!marca) return;
  editMarcaIndex = idx;
  q("marcaNombre").value = marca.name;
  q("marcaId").value = marca.id;
  q("marcaLogo").value = marca.logo;
  updateMarcaPreview(marca.logo);
  q("agregarMarcaBtn").innerHTML = '<i class="fas fa-sync"></i> Actualizar marca';
  q("marcaFormCard").scrollIntoView({ behavior: "smooth", block: "start" });
}

function resetMarcaForm() {
  editMarcaIndex = null;
  q("marcaNombre").value = "";
  q("marcaId").value = "";
  q("marcaLogo").value = "";
  q("marcaLogoPreview").style.display = "none";
  q("agregarMarcaBtn").innerHTML = '<i class="fas fa-plus"></i> Agregar marca';
}

function updateMarcaPreview(url) {
  const preview = q("marcaLogoPreview");
  const img = q("marcaLogoImg");
  if (url && url.startsWith("http")) {
    img.src = url;
    preview.style.display = "block";
  } else {
    preview.style.display = "none";
  }
}

function saveMarca() {
  const nombre = q("marcaNombre").value.trim();
  const id = q("marcaId").value.trim().toLowerCase().replace(/\s+/g, "-");
  const logo = q("marcaLogo").value.trim();

  if (!nombre || !id) {
    showToast("Nombre e ID son obligatorios");
    return;
  }

  // Verificar ID duplicado (excepto al editar la misma)
  const duplicate = state.marcas.findIndex(b => b.id === id);
  if (duplicate !== -1 && duplicate !== editMarcaIndex) {
    showToast("Ya existe una marca con ese ID");
    return;
  }

  const payload = { id, name: nombre, logo: logo || `https://placehold.co/80x80/334155/white?text=${nombre.charAt(0)}` };

  if (editMarcaIndex !== null) {
    state.marcas[editMarcaIndex] = payload;
    // Actualizar BRANDS alias
    BRANDS[editMarcaIndex] = payload;
    syncAndNotify("Marca actualizada");
  } else {
    state.marcas.push(payload);
    BRANDS.push(payload);
    syncAndNotify("Marca agregada");
  }

  renderMarcasList();
  populateMarcaSelect();
  resetMarcaForm();
}

function deleteMarca(idx) {
  if (!confirm(`¿Eliminar la marca "${state.marcas[idx]?.name}"?`)) return;
  state.marcas.splice(idx, 1);
  BRANDS.splice(idx, 1);
  syncAndNotify("Marca eliminada");
  renderMarcasList();
  populateMarcaSelect();
}

function renderAdminProductList() {
  const container = q("listaProductosAdmin");
  if (!container) return;

  if (state.productos.length === 0) {
    container.innerHTML = '<div class="empty-state"><i class="fas fa-box-open"></i><p>No hay productos aún</p></div>';
    return;
  }

  container.innerHTML = "";
  state.productos.forEach((prod, idx) => {
    const card = document.createElement("div");
    card.className = "admin-product-item";
    card.innerHTML = `
      <div class="admin-product-head">
        <img src="${prod.imagen}" alt="${prod.nombre}" onerror="this.src='https://placehold.co/80x80/94a3b8/white?text=Img'">
        <div>
          <strong>${prod.nombre}</strong>
          <p>${prod.precio}</p>
          <span class="brand-chip">${prod.marca || inferBrandFromProduct(prod)}</span>
        </div>
      </div>
      <div class="admin-product-actions">
        <button class="btn-edit" data-action="edit" data-idx="${idx}"><i class="fas fa-pen"></i> Editar</button>
        <button class="btn-delete" data-action="delete" data-idx="${idx}"><i class="fas fa-trash"></i> Eliminar</button>
      </div>
    `;
    container.appendChild(card);
  });
}

function loadProductToForm(idx) {
  const prod = state.productos[idx];
  if (!prod) return;

  editIndex = idx;
  q("prodNombre").value = prod.nombre;
  q("prodPrecio").value = prod.precio;
  q("prodDesc").value = prod.descripcion || "";
  q("prodImagen").value = prod.imagen || "";
  q("prodMarca").value = inferBrandFromProduct(prod);
  q("agregarProductoBtn").innerHTML = '<i class="fas fa-sync"></i> Actualizar producto';
  q("productFormCard").scrollIntoView({ behavior: "smooth", block: "start" });
}

function resetProductForm() {
  editIndex = null;
  ["prodNombre", "prodPrecio", "prodDesc", "prodImagen"].forEach((id) => {
    q(id).value = "";
  });
  q("prodMarca").value = "auto";
  q("agregarProductoBtn").innerHTML = '<i class="fas fa-plus"></i> Agregar producto';
}

function saveProduct() {
  const nombre = q("prodNombre").value.trim();
  const precio = q("prodPrecio").value.trim();
  const descripcion = q("prodDesc").value.trim();
  let imagen = q("prodImagen").value.trim();
  const marcaInput = q("prodMarca").value;

  if (!nombre || !precio) {
    showToast("Nombre y precio son obligatorios");
    return;
  }

  if (imagen && !imagen.startsWith("http")) {
    showToast("La URL de imagen debe iniciar con http");
    return;
  }

  if (!imagen) {
    imagen = `https://placehold.co/400x300/DC2626/white?text=${encodeURIComponent(nombre.slice(0, 15))}`;
  }

  const marca = marcaInput === "auto" ? inferBrandFromProduct({ nombre }) : marcaInput;
  const payload = { nombre, precio, descripcion, imagen, marca };

  if (editIndex !== null) {
    state.productos[editIndex] = { ...state.productos[editIndex], ...payload };
    syncAndNotify("Producto actualizado");
  } else {
    state.productos.push({ id: Date.now(), ...payload });
    syncAndNotify("Producto agregado");
  }

  renderAdminProductList();
  resetProductForm();
}

function deleteProduct(idx) {
  if (!confirm("¿Eliminar este producto?")) return;
  state.productos.splice(idx, 1);
  syncAndNotify("Producto eliminado");
  renderAdminProductList();
}

function renderCarruselAdminList() {
  const container = q("imagenesCarruselList");
  if (!container) return;

  if (state.carruselImagenes.length === 0) {
    container.innerHTML = '<p style="color: var(--text-muted);">No hay imágenes en el carrusel</p>';
    return;
  }

  container.innerHTML = "";
  state.carruselImagenes.forEach((img, idx) => {
    const row = document.createElement("div");
    row.className = "carousel-row";
    row.innerHTML = `
      <img src="${img}" alt="img-${idx}" class="img-preview" onerror="this.src='https://placehold.co/60x40/94a3b8/white?text=Error'">
      <span>${img}</span>
      <button class="btn-delete" data-carousel-del="${idx}"><i class="fas fa-trash"></i></button>
    `;
    container.appendChild(row);
  });
}

function saveContent() {
  const slogan = q("editarSlogan").value.trim();
  const whatsapp = q("editarWhatsapp").value.trim();
  const direccion = q("editarDireccion").value.trim();
  const horario = q("editarHorario").value.trim();

  if (slogan) state.slogan = slogan;
  if (whatsapp) state.whatsappNumber = whatsapp.replace(/\D/g, "");
  if (direccion) state.direccion = direccion;
  if (horario) state.horario = horario;

  syncAndNotify("Contenido actualizado");
}

function saveConfig() {
  const lang = q("defaultLang").value;
  const coords = q("mapCoords").value.trim();
  const newPass = q("newPassword").value.trim();
  const newEmail = q("adminEmailConfig").value.trim();

  state.currentLang = lang;
  state.config.defaultLang = lang;

  if (coords && /^-?\d+\.?\d*,-?\d+\.?\d*$/.test(coords)) {
    state.config.mapCoords = coords;
  }

  if (newPass.length >= 6) {
    state.config.adminPassword = newPass;
  }

  if (newEmail.includes("@")) {
    state.config.adminEmail = newEmail;
  }

  syncAndNotify("Configuración guardada");
  q("newPassword").value = "";
}

function setActiveTab(tab) {
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tab);
  });
  document.querySelectorAll(".tab-pane").forEach((pane) => {
    pane.classList.toggle("active-pane", pane.id === `${tab}Tab`);
  });
}

function bindEvents() {
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => setActiveTab(btn.dataset.tab));
  });

  q("agregarProductoBtn").addEventListener("click", saveProduct);
  q("cancelEditBtn").addEventListener("click", resetProductForm);

  q("listaProductosAdmin").addEventListener("click", (e) => {
    const target = e.target.closest("button");
    if (!target) return;
    const idx = Number(target.dataset.idx);
    if (target.dataset.action === "edit") loadProductToForm(idx);
    if (target.dataset.action === "delete") deleteProduct(idx);
  });

  // Marcas
  q("agregarMarcaBtn").addEventListener("click", saveMarca);
  q("cancelMarcaBtn").addEventListener("click", resetMarcaForm);

  q("marcaLogo").addEventListener("input", (e) => updateMarcaPreview(e.target.value.trim()));

  q("listaMarcasAdmin").addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    if (btn.dataset.marcaEdit !== undefined) loadMarcaToForm(Number(btn.dataset.marcaEdit));
    if (btn.dataset.marcaDel !== undefined) deleteMarca(Number(btn.dataset.marcaDel));
  });

  q("guardarTextosBtn").addEventListener("click", saveContent);
  q("guardarConfigBtn").addEventListener("click", saveConfig);

  q("agregarImgCarruselBtn").addEventListener("click", () => {
    const url = q("nuevaImgCarrusel").value.trim();
    if (!url || !url.startsWith("http")) {
      showToast("Ingresa una URL válida");
      return;
    }
    state.carruselImagenes.push(url);
    q("nuevaImgCarrusel").value = "";
    syncAndNotify("Imagen agregada al carrusel");
    renderCarruselAdminList();
  });

  q("imagenesCarruselList").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-carousel-del]");
    if (!btn) return;
    const idx = Number(btn.dataset.carouselDel);
    state.carruselImagenes.splice(idx, 1);
    syncAndNotify("Imagen eliminada del carrusel");
    renderCarruselAdminList();
  });

  q("resetCarruselDefault").addEventListener("click", () => {
    if (!confirm("¿Restablecer imágenes del carrusel por defecto?")) return;
    state.carruselImagenes = [...DEFAULT_STATE.carruselImagenes];
    syncAndNotify("Carrusel restablecido");
    renderCarruselAdminList();
  });

  q("logoutBtn").addEventListener("click", () => {
    setAdminSession(false);
    window.location.href = "index.html";
  });

  q("goStoreBtn").addEventListener("click", () => {
    window.location.href = "index.html";
  });
}

function initFormValues() {
  q("editarSlogan").value = state.slogan;
  q("editarWhatsapp").value = state.whatsappNumber;
  q("editarDireccion").value = state.direccion;
  q("editarHorario").value = state.horario;
  q("defaultLang").value = state.currentLang;
  q("mapCoords").value = state.config.mapCoords;
  q("adminEmailConfig").value = state.config.adminEmail;
}

function init() {
  bindEvents();
  initFormValues();
  populateMarcaSelect();
  renderAdminProductList();
  renderCarruselAdminList();
  renderMarcasList();
  setActiveTab("productos");
}

document.addEventListener("DOMContentLoaded", init);
