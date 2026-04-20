export const STORAGE_KEY = "celbogota_data";
export const ADMIN_SESSION_KEY = "celbogota_admin_session";

export const DEFAULT_CONFIG = {
  adminEmail: "admin@celbogota.com",
  adminPassword: "CelBogota2026!",
  defaultLang: "es",
  mapCoords: "4.7110,-74.0720",
};

// Función para generar imagen aleatoria única por producto
function generateImage(seed) {
  const colors = ["DC2626", "2563eb", "f59e0b", "6366f1", "8b5cf6", "10b981", "ef4444", "ec4899", "22c55e", "facc15"];
  const color = colors[seed % colors.length];
  const rand = Math.floor(Math.random() * 10000);
  return `https://placehold.co/400x300/${color}/white?text=Cell+${rand}`;
}

// Forzar actualización de imágenes al cargar
function refreshProductImages(productos) {
  return productos.map((prod, index) => ({
    ...prod,
    imagen: generateImage(prod.id || index + 1)
  }));
}

export const DEFAULT_STATE = {
  productos: [
    {
      id: 1,
      nombre: "iPhone 16 Pro Max",
      precio: "$ 5.200.000",
      descripcion: "Chip A18 Pro, cámara 48MP, titanio, pantalla 6.9\".",
      imagen: generateImage(1),
      marca: "apple",
    },
    {
      id: 2,
      nombre: "iPhone 16",
      precio: "$ 3.900.000",
      descripcion: "Chip A18, cámara 48MP, diseño moderno.",
      imagen: generateImage(2),
      marca: "apple",
    },
    {
      id: 3,
      nombre: "iPhone 15 Pro",
      precio: "$ 3.800.000",
      descripcion: "Chip A17 Pro, cámara 48MP, titanio.",
      imagen: generateImage(3),
      marca: "apple",
    },
    {
      id: 4,
      nombre: "iPhone 15",
      precio: "$ 2.900.000",
      descripcion: "Chip A16, cámara 48MP, pantalla Super Retina.",
      imagen: generateImage(4),
      marca: "apple",
    },
    {
      id: 5,
      nombre: "iPhone SE 2025",
      precio: "$ 1.800.000",
      descripcion: "Chip A17, botón Home, diseño clásico.",
      imagen: generateImage(5),
      marca: "apple",
    },
    {
      id: 6,
      nombre: "Samsung Galaxy S25 Ultra",
      precio: "$ 5.500.000",
      descripcion: "Snapdragon 8 Elite, IA avanzada, S Pen.",
      imagen: generateImage(6),
      marca: "samsung",
    },
    {
      id: 7,
      nombre: "Samsung Galaxy S25+",
      precio: "$ 4.100.000",
      descripcion: "Pantalla 6.7\", cámara 50MP, IA integrada.",
      imagen: generateImage(7),
      marca: "samsung",
    },
    {
      id: 8,
      nombre: "Samsung Galaxy S25",
      precio: "$ 3.500.000",
      descripcion: "Pantalla 6.2\", diseño elegante, rendimiento óptimo.",
      imagen: generateImage(8),
      marca: "samsung",
    },
    {
      id: 9,
      nombre: "Samsung Galaxy A56",
      precio: "$ 1.800.000",
      descripcion: "Cámara 50MP, pantalla AMOLED, batería duradera.",
      imagen: generateImage(9),
      marca: "samsung",
    },
    {
      id: 10,
      nombre: "Samsung Galaxy A36",
      precio: "$ 1.300.000",
      descripcion: "Pantalla 6.7\", cámara triple, buena autonomía.",
      imagen: generateImage(10),
      marca: "samsung",
    },
    {
      id: 11,
      nombre: "Xiaomi 15 Ultra",
      precio: "$ 4.200.000",
      descripcion: "Snapdragon 8 Elite, cámara Leica 1\", carga 90W.",
      imagen: generateImage(11),
      marca: "xiaomi",
    },
    {
      id: 12,
      nombre: "Xiaomi 15",
      precio: "$ 2.900.000",
      descripcion: "Snapdragon 8 Elite, cámara Leica, carga 90W.",
      imagen: generateImage(12),
      marca: "xiaomi",
    },
    {
      id: 13,
      nombre: "Xiaomi 14T Pro",
      precio: "$ 2.100.000",
      descripcion: "Cámara Leica, pantalla 144Hz, carga 120W.",
      imagen: generateImage(13),
      marca: "xiaomi",
    },
    {
      id: 14,
      nombre: "Redmi Note 14 Pro",
      precio: "$ 1.200.000",
      descripcion: "Cámara 200MP, pantalla AMOLED, batería 5000mAh.",
      imagen: generateImage(14),
      marca: "xiaomi",
    },
    {
      id: 15,
      nombre: "Redmi 14C",
      precio: "$ 650.000",
      descripcion: "Pantalla 6.88\", cámara 50MP, gran batería.",
      imagen: generateImage(15),
      marca: "xiaomi",
    },
    {
      id: 16,
      nombre: "Motorola Edge 50 Ultra",
      precio: "$ 3.200.000",
      descripcion: "Snapdragon 8s Gen 3, cámara 50MP, carga 125W.",
      imagen: generateImage(16),
      marca: "motorola",
    },
    {
      id: 17,
      nombre: "Motorola Edge 50 Pro",
      precio: "$ 2.400.000",
      descripcion: "Pantalla pOLED 144Hz, cámara 50MP, carga 125W.",
      imagen: generateImage(17),
      marca: "motorola",
    },
    {
      id: 18,
      nombre: "Motorola Edge 50",
      precio: "$ 1.800.000",
      descripcion: "Pantalla pOLED 120Hz, cámara 50MP, batería duradera.",
      imagen: "https://placehold.co/400x300/6366f1/white?text=Edge+50",
      marca: "motorola",
    },
    {
      id: 19,
      nombre: "Motorola Moto G85",
      precio: "$ 1.100.000",
      descripcion: "Pantalla AMOLED 6.7\", cámara 50MP, altavoces stereo.",
      imagen: "https://placehold.co/400x300/6366f1/white?text=Moto+G85",
      marca: "motorola",
    },
    {
      id: 20,
      nombre: "Motorola Moto G35",
      precio: "$ 700.000",
      descripcion: "Pantalla 6.5\", cámara 50MP, buena autonomía.",
      imagen: "https://placehold.co/400x300/6366f1/white?text=Moto+G35",
      marca: "motorola",
    },
    {
      id: 21,
      nombre: "Honor Magic 7 Pro",
      precio: "$ 4.500.000",
      descripcion: "Snapdragon 8 Elite, IA avanzada, cámara 200MP.",
      imagen: "https://placehold.co/400x300/8b5cf6/white?text=Magic+7+Pro",
      marca: "honor",
    },
    {
      id: 22,
      nombre: "Honor Magic 7",
      precio: "$ 3.200.000",
      descripcion: "Snapdragon 8 Elite, cámara 50MP, carga 100W.",
      imagen: "https://placehold.co/400x300/8b5cf6/white?text=Magic+7",
      marca: "honor",
    },
    {
      id: 23,
      nombre: "Honor Magic 6 Pro",
      precio: "$ 3.800.000",
      descripcion: "Cámara 180MP, pantalla LTPO, batería 5600mAh.",
      imagen: "https://placehold.co/400x300/8b5cf6/white?text=Magic+6+Pro",
      marca: "honor",
    },
    {
      id: 24,
      nombre: "Honor 200 Pro",
      precio: "$ 2.200.000",
      descripcion: "Cámara 50MP, pantalla AMOLED, carga 100W.",
      imagen: "https://placehold.co/400x300/8b5cf6/white?text=Honor+200+Pro",
      marca: "honor",
    },
    {
      id: 25,
      nombre: "Honor X9b",
      precio: "$ 1.000.000",
      descripcion: "Pantalla AMOLED 6.78\", cámara 108MP, resistente.",
      imagen: "https://placehold.co/400x300/8b5cf6/white?text=Honor+X9b",
      marca: "honor",
    },
    {
      id: 26,
      nombre: "OPPO Find X8 Pro",
      precio: "$ 4.100.000",
      descripcion: "Dimensity 9400, Hasselblad camera, carga 80W.",
      imagen: "https://placehold.co/400x300/10b981/white?text=Find+X8+Pro",
      marca: "oppo",
    },
    {
      id: 27,
      nombre: "OPPO Find X8",
      precio: "$ 2.900.000",
      descripcion: "Dimensity 9400, cámara Hasselblad, diseño premium.",
      imagen: "https://placehold.co/400x300/10b981/white?text=Find+X8",
      marca: "oppo",
    },
    {
      id: 28,
      nombre: "OPPO Reno 13 Pro",
      precio: "$ 2.100.000",
      descripcion: "Cámara 50MP, pantalla AMOLED, carga 80W.",
      imagen: "https://placehold.co/400x300/10b981/white?text=Reno+13+Pro",
      marca: "oppo",
    },
    {
      id: 29,
      nombre: "OPPO Reno 12",
      precio: "$ 1.500.000",
      descripcion: "Pantalla AMOLED 6.7\", cámara 50MP, IA integrada.",
      imagen: "https://placehold.co/400x300/10b981/white?text=Reno+12",
      marca: "oppo",
    },
    {
      id: 30,
      nombre: "OPPO A80",
      precio: "$ 900.000",
      descripcion: "Pantalla AMOLED, cámara 50MP, batería 5000mAh.",
      imagen: "https://placehold.co/400x300/10b981/white?text=OPPO+A80",
      marca: "oppo",
    },
    {
      id: 31,
      nombre: "Huawei Mate 70 Pro",
      precio: "$ 4.300.000",
      descripcion: "Kirin 9020, cámara XMAGE, HarmonyOS 5.",
      imagen: "https://placehold.co/400x300/ef4444/white?text=Mate+70+Pro",
      marca: "huawei",
    },
    {
      id: 32,
      nombre: "Huawei Mate 70",
      precio: "$ 3.200.000",
      descripcion: "Kirin 9020, cámara XMAGE, pantalla OLED.",
      imagen: "https://placehold.co/400x300/ef4444/white?text=Mate+70",
      marca: "huawei",
    },
    {
      id: 33,
      nombre: "Huawei Pura 70 Pro",
      precio: "$ 3.500.000",
      descripcion: "Cámara 50MP, zoom 100x, carga 100W.",
      imagen: "https://placehold.co/400x300/ef4444/white?text=Pura+70+Pro",
      marca: "huawei",
    },
    {
      id: 34,
      nombre: "Huawei Pura 70",
      precio: "$ 2.400.000",
      descripcion: "Cámara 50MP, pantalla OLED, diseño elegante.",
      imagen: "https://placehold.co/400x300/ef4444/white?text=Pura+70",
      marca: "huawei",
    },
    {
      id: 35,
      nombre: "Huawei nova 13 Pro",
      precio: "$ 1.800.000",
      descripcion: "Cámara 50MP, pantalla OLED, carga 100W.",
      imagen: "https://placehold.co/400x300/ef4444/white?text=nova+13+Pro",
      marca: "huawei",
    },
    {
      id: 36,
      nombre: "Vivo X100 Pro",
      precio: "$ 3.800.000",
      descripcion: "Dimensity 9300, cámara蔡司, carga 120W.",
      imagen: "https://placehold.co/400x300/ec4899/white?text=Vivo+X100+Pro",
      marca: "vivo",
    },
    {
      id: 37,
      nombre: "Vivo X100",
      precio: "$ 2.600.000",
      descripcion: "Dimensity 9300, cámara蔡司, diseño premium.",
      imagen: "https://placehold.co/400x300/ec4899/white?text=Vivo+X100",
      marca: "vivo",
    },
    {
      id: 38,
      nombre: "Vivo V30 Pro",
      precio: "$ 1.800.000",
      descripcion: "Cámara 50MP con蔡司, pantalla AMOLED, carga 80W.",
      imagen: "https://placehold.co/400x300/ec4899/white?text=Vivo+V30+Pro",
      marca: "vivo",
    },
    {
      id: 39,
      nombre: "Vivo V30",
      precio: "$ 1.200.000",
      descripcion: "Pantalla AMOLED 6.78\", cámara 50MP, batería 5000mAh.",
      imagen: "https://placehold.co/400x300/ec4899/white?text=Vivo+V30",
      marca: "vivo",
    },
    {
      id: 40,
      nombre: "Vivo Y200",
      precio: "$ 750.000",
      descripcion: "Pantalla AMOLED, cámara 50MP, buena autonomía.",
      imagen: "https://placehold.co/400x300/ec4899/white?text=Vivo+Y200",
      marca: "vivo",
    },
    {
      id: 41,
      nombre: "Google Pixel 9 Pro XL",
      precio: "$ 4.200.000",
      descripcion: "Tensor G4, cámara 50MP, IA de Google.",
      imagen: "https://placehold.co/400x300/22c55e/white?text=Pixel+9+Pro+XL",
      marca: "google",
    },
    {
      id: 42,
      nombre: "Google Pixel 9 Pro",
      precio: "$ 3.500.000",
      descripcion: "Tensor G4, cámara 50MP, 7 años de actualizaciones.",
      imagen: "https://placehold.co/400x300/22c55e/white?text=Pixel+9+Pro",
      marca: "google",
    },
    {
      id: 43,
      nombre: "Google Pixel 9",
      precio: "$ 2.500.000",
      descripcion: "Tensor G4, cámara 50MP, pantalla OLED.",
      imagen: "https://placehold.co/400x300/22c55e/white?text=Pixel+9",
      marca: "google",
    },
    {
      id: 44,
      nombre: "Google Pixel 8a",
      precio: "$ 1.600.000",
      descripcion: "Tensor G3, cámara 64MP, pantalla 120Hz.",
      imagen: "https://placehold.co/400x300/22c55e/white?text=Pixel+8a",
      marca: "google",
    },
    {
      id: 45,
      nombre: "Google Pixel 7a",
      precio: "$ 1.100.000",
      descripcion: "Tensor G2, cámara 64MP, buenas fotos nocturnas.",
      imagen: "https://placehold.co/400x300/22c55e/white?text=Pixel+7a",
      marca: "google",
    },
    {
      id: 46,
      nombre: "Realme GT 6",
      precio: "$ 2.200.000",
      descripcion: "Snapdragon 8s Gen 3, pantalla 144Hz, carga 120W.",
      imagen: "https://placehold.co/400x300/facc15/black?text=Realme+GT+6",
      marca: "realme",
    },
    {
      id: 47,
      nombre: "Realme GT 5",
      precio: "$ 1.800.000",
      descripcion: "Snapdragon 8 Gen 2, pantalla 144Hz, carga 240W.",
      imagen: "https://placehold.co/400x300/facc15/black?text=Realme+GT+5",
      marca: "realme",
    },
    {
      id: 48,
      nombre: "Realme 12 Pro+",
      precio: "$ 1.400.000",
      descripcion: "Cámara 200MP, pantalla AMOLED, carga 67W.",
      imagen: "https://placehold.co/400x300/facc15/black?text=Realme+12+Pro+",
      marca: "realme",
    },
    {
      id: 49,
      nombre: "Realme 12",
      precio: "$ 950.000",
      descripcion: "Pantalla AMOLED 6.7\", cámara 50MP, carga 45W.",
      imagen: "https://placehold.co/400x300/facc15/black?text=Realme+12",
      marca: "realme",
    },
    {
      id: 50,
      nombre: "Realme C65",
      precio: "$ 600.000",
      descripcion: "Pantalla 6.5\", cámara 50MP, batería 5000mAh.",
      imagen: "https://placehold.co/400x300/facc15/black?text=Realme+C65",
      marca: "realme",
    },
  ],
  carruselImagenes: [
    "https://images.pexels.com/photos/47261/pexels-photo-47261.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    "https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    "https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    "https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    "https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
  ],
  slogan: "✨ Calidad y confianza en cada equipo ✨",
  whatsappNumber: "3236999706",
  direccion: "Cra 93D #138D - 19, Bogotá",
  horario: "Lun-Sáb: 9:00 AM - 7:00 PM",
  currentLang: "es",
  config: { ...DEFAULT_CONFIG },
  marcas: null, // null = usar DEFAULT_BRANDS
};

export const DEFAULT_BRANDS = [
  { id: "samsung", name: "Samsung", logo: "https://upload.wikimedia.org/wikipedia/commons/2/2e/Samsung_Logo.svg" },
  { id: "apple", name: "Apple", logo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" },
  { id: "xiaomi", name: "Xiaomi", logo: "https://upload.wikimedia.org/wikipedia/commons/2/23/Xiaomi_logo_%28solo_texto%29.svg" },
  { id: "motorola", name: "Motorola", logo: "https://upload.wikimedia.org/wikipedia/commons/2/24/Motorola_M Logo.svg" },
  { id: "honor", name: "Honor", logo: "https://upload.wikimedia.org/wikipedia/commons/5/58/Honor_Logo.svg" },
  { id: "oppo", name: "Oppo", logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Oppo_Logo.svg" },
  { id: "huawei", name: "Huawei", logo: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Huawei_Logo.svg" },
  { id: "vivo", name: "Vivo", logo: "https://upload.wikimedia.org/wikipedia/commons/5/5e/Vivo_logo.svg" },
  { id: "google", name: "Google", logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" },
  { id: "realme", name: "Realme", logo: "https://upload.wikimedia.org/wikipedia/commons/3/3e/Realme_logo.svg" },
];

// Alias para compatibilidad con código existente — se sobreescribe con state.marcas en runtime
export let BRANDS = [...DEFAULT_BRANDS];

export const translations = {
  es: {
    brand_name: "Cel Bogotá",
    brand_tagline: "Tu mejor aliado en tecnología",
    welcome_default: "✨ Calidad y confianza en cada equipo ✨",
    featured_title: "Nuestros destacados",
    brands_title: "Explora por marca",
    brand_filter_label: "Filtrar por marca:",
    brand_all: "Todas",
    contact_title: "Contáctanos",
    location_title: "Nuestra Ubicación",
    label_address: "Dirección",
    label_whatsapp: "WhatsApp",
    label_hours: "Horario",
    hours: "Lun-Sáb: 9:00 AM - 7:00 PM",
    rights: "Todos los derechos reservados",
    admin_login: "Acceso Administrativo",
    login_desc: "Ingresa tus credenciales para gestionar el sitio",
    email_label: "Correo electrónico",
    password_label: "Contraseña",
    login_error: "Credenciales incorrectas. Intenta de nuevo.",
    login_button: "Ingresar",
    consult_whatsapp: "Consultar por WhatsApp",
    texts_updated: "Contenido actualizado",
    view_all: "Ver catálogo completo",
    full_catalog: "Catálogo Completo",
    back_home: "Volver al inicio",
    all_brands: "Todas",
    sort_by: "Ordenar por:",
    sort_default: "Predeterminado",
    price_asc: "Precio: Menor a Mayor",
    price_desc: "Precio: Mayor a Menor",
    name_asc: "Nombre: A-Z",
    theme_dark: "Modo oscuro",
    theme_light: "Modo claro",
  },
  en: {
    brand_name: "Cel Bogotá",
    brand_tagline: "Your best tech partner",
    welcome_default: "✨ Quality and trust in every device ✨",
    featured_title: "Featured Products",
    brands_title: "Explore by brand",
    brand_filter_label: "Filter by brand:",
    brand_all: "All",
    contact_title: "Contact Us",
    location_title: "Our Location",
    label_address: "Address",
    label_whatsapp: "WhatsApp",
    label_hours: "Hours",
    hours: "Mon-Sat: 9:00 AM - 7:00 PM",
    rights: "All rights reserved",
    admin_login: "Admin Access",
    login_desc: "Enter your credentials to manage the site",
    email_label: "Email address",
    password_label: "Password",
    login_error: "Invalid credentials. Please try again.",
    login_button: "Sign In",
    consult_whatsapp: "Chat on WhatsApp",
    texts_updated: "Content updated",
    view_all: "View full catalog",
    full_catalog: "Full Catalog",
    back_home: "Back to home",
    all_brands: "All",
    sort_by: "Sort by:",
    sort_default: "Default",
    price_asc: "Price: Low to High",
    price_desc: "Price: High to Low",
    name_asc: "Name: A-Z",
    theme_dark: "Dark mode",
    theme_light: "Light mode",
  },
};

export function inferBrandFromProduct(producto) {
  if (producto?.marca) return String(producto.marca).toLowerCase();
  const nombre = String(producto?.nombre || "").toLowerCase();
  if (nombre.includes("samsung") || nombre.includes("galaxy")) return "samsung";
  if (nombre.includes("xiaomi") || nombre.includes("redmi") || nombre.includes("poco")) return "xiaomi";
  if (nombre.includes("tecno") || nombre.includes("camon") || nombre.includes("spark")) return "tecno";
  if (nombre.includes("iphone") || nombre.includes("apple")) return "apple";
  return "other";
}

function cloneDefaults() {
  return structuredClone(DEFAULT_STATE);
}

export function loadState() {
  const state = cloneDefaults();

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      // Guardar productos por defecto si no hay datos
      const defaultState = cloneDefaults();
      defaultState.productos = refreshProductImages(defaultState.productos);
      saveState(defaultState);
      return normalizeState(defaultState);
    }

    const parsed = JSON.parse(raw);
    const fromConfig = parsed.config || {};

    // Si la versión del storage es antigua o no tiene productos válidos, usar defaults
    if (!parsed.version || parsed.version < 2 || !Array.isArray(parsed.productos) || parsed.productos.length === 0) {
      // storage viejo o vacío: conservar config pero resetear productos con los 50 defaults
      const freshDefaults = cloneDefaults();
      state.productos = freshDefaults.productos;
      // Guardar inmediatamente con versión actualizada para no repetir esto
      saveState({ ...state, config: { adminEmail: fromConfig.adminEmail || DEFAULT_CONFIG.adminEmail, adminPassword: fromConfig.adminPassword || DEFAULT_CONFIG.adminPassword, defaultLang: fromConfig.defaultLang || DEFAULT_CONFIG.defaultLang, mapCoords: fromConfig.mapCoords || DEFAULT_CONFIG.mapCoords } });
    } else if (Array.isArray(parsed.productos) && parsed.productos.length > 0) {
      state.productos = parsed.productos;
    }
    
    if (Array.isArray(parsed.carrusel)) state.carruselImagenes = parsed.carrusel;
    if (Array.isArray(parsed.carruselImagenes)) state.carruselImagenes = parsed.carruselImagenes;
    if (Array.isArray(parsed.marcas) && parsed.marcas.length > 0) state.marcas = parsed.marcas;
    if (typeof parsed.slogan === "string") state.slogan = parsed.slogan;
    if (typeof parsed.whatsapp === "string") state.whatsappNumber = parsed.whatsapp;
    if (typeof parsed.whatsappNumber === "string") state.whatsappNumber = parsed.whatsappNumber;
    if (typeof parsed.direccion === "string") state.direccion = parsed.direccion;
    if (typeof parsed.horario === "string") state.horario = parsed.horario;
    if (typeof parsed.lang === "string") state.currentLang = parsed.lang;
    if (typeof parsed.currentLang === "string") state.currentLang = parsed.currentLang;

    state.config = {
      adminEmail: fromConfig.adminEmail || parsed.adminEmail || DEFAULT_CONFIG.adminEmail,
      adminPassword: fromConfig.adminPassword || parsed.adminPassword || DEFAULT_CONFIG.adminPassword,
      defaultLang: fromConfig.defaultLang || parsed.defaultLang || DEFAULT_CONFIG.defaultLang,
      mapCoords: fromConfig.mapCoords || parsed.mapCoords || DEFAULT_CONFIG.mapCoords,
    };
  } catch (error) {
    console.warn("Error cargando storage:", error);
  }

  return normalizeState(state);
}

function normalizeState(state) {
  // Sincronizar marcas dinámicas con el alias exportado
  if (Array.isArray(state.marcas) && state.marcas.length > 0) {
    BRANDS.length = 0;
    state.marcas.forEach(b => BRANDS.push(b));
  } else {
    state.marcas = [...DEFAULT_BRANDS];
    BRANDS.length = 0;
    DEFAULT_BRANDS.forEach(b => BRANDS.push(b));
  }

  state.productos = state.productos.map((prod) => ({
    ...prod,
    marca: inferBrandFromProduct(prod),
  }));

  if (!state.currentLang) state.currentLang = state.config.defaultLang || "es";
  return state;
}

export function saveState(state) {
  const payload = {
    version: 2,
    productos: state.productos,
    carrusel: state.carruselImagenes,
    carruselImagenes: state.carruselImagenes,
    marcas: state.marcas,
    slogan: state.slogan,
    whatsapp: state.whatsappNumber,
    whatsappNumber: state.whatsappNumber,
    direccion: state.direccion,
    horario: state.horario,
    lang: state.currentLang,
    currentLang: state.currentLang,
    mapCoords: state.config.mapCoords,
    defaultLang: state.config.defaultLang,
    adminEmail: state.config.adminEmail,
    adminPassword: state.config.adminPassword,
    config: state.config,
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
}

const THEME_KEY = "celbogota_theme";

export function getTheme() {
  return localStorage.getItem(THEME_KEY) || "light";
}

export function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(THEME_KEY, theme);
  const btn = document.getElementById("themeToggleBtn");
  if (btn) {
    btn.innerHTML = theme === "dark"
      ? '<i class="fas fa-sun"></i>'
      : '<i class="fas fa-moon"></i>';
    btn.title = theme === "dark" ? "Modo claro" : "Modo oscuro";
  }
}

export function toggleTheme() {
  const current = getTheme();
  applyTheme(current === "dark" ? "light" : "dark");
}

export function setAdminSession(enabled) {
  if (enabled) {
    sessionStorage.setItem(ADMIN_SESSION_KEY, "1");
    return;
  }
  sessionStorage.removeItem(ADMIN_SESSION_KEY);
}

export function isAdminSession() {
  return sessionStorage.getItem(ADMIN_SESSION_KEY) === "1";
}

export function buildMapEmbedUrl(coords) {
  const [lat, lng] = String(coords || DEFAULT_CONFIG.mapCoords).split(",").map((item) => item.trim());
  if (!lat || !lng) return "https://maps.google.com/maps?q=Bogotá&t=&z=13&ie=UTF8&iwloc=&output=embed";
  return `https://maps.google.com/maps?q=${encodeURIComponent(`${lat},${lng}`)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
}
