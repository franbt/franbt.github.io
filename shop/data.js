const FOLDED = "folded.png";
const FLAT = "flat.png";
const BUST = { M: "bust-m.jpg", L: "bust-l.jpg" };

function bust(size) {
  return BUST[size] || BUST.M;
}

function plateImage(plate) {
  return `plates/${plate.id}.jpg`;
}
const STORAGE_KEY = "uvms-lang";

const COPY = {
  en: {
    htmlLang: "en",
    title: "UVMS — White / Carbon / Organic",
    version: "[ Version / spec:0.1 ]",
    contact: "Contact",
    langLabel: "Language",
    kicker: "Edition 1/1",
    heading: "White / Carbon / Organic",
    count: (n) => `[ ${n} plates available ]`,
    catalog: "Plates",
    press: "UVMS archival press",
    acquire: "Acquire",
    alt: (id, size) => `Plate ${id}, ${size === "L" ? "male" : "female"} bust, size ${size}`,
    order: "Order",
    orderTitle: "UVMS — Order",
    orderKicker: "Order sheet",
    orderHeading: "Order",
    orderLead: "One plate per sheet. Print it and save the PDF, then email the file to saavento@gmail.com. Put the reference and your name in the subject.",
    customer: "Customer",
    name: "Name",
    email: "Email",
    phone: "Phone",
    address: "Address",
    postal: "Postal code",
    city: "City",
    size: "Size",
    delivery: "Delivery",
    post: "Shipping included. Shipping only within mainland Spain.",
    included: "shipping included",
    peninsula: "Shipping only within mainland Spain.",
    payment: "Payment",
    transfer: "Bank transfer",
    bizum: "Bizum",
    cash: "Cash on delivery",
    designedSize: "Designed size",
    sizeOnly: "This edition was made in this size only. No other size is available.",
    item: "Plate",
    notes: "Notes",
    notesHint: "Optional",
    reference: "Reference",
    print: "Print / save PDF",
    mailLine: "Email this PDF to saavento@gmail.com",
  },
  es: {
    htmlLang: "es",
    title: "UVMS — Blanco / Carbono / Orgánico",
    version: "[ Versión / spec:0.1 ]",
    contact: "Contacto",
    langLabel: "Idioma",
    kicker: "Edición 1/1",
    heading: "Blanco / Carbono / Orgánico",
    count: (n) => `[ ${n} planchas disponibles ]`,
    catalog: "Planchas",
    press: "UVMS prensa de archivo",
    acquire: "Adquirir",
    alt: (id, size) => `Plancha ${id}, busto ${size === "L" ? "masculino" : "femenino"}, talla ${size}`,
    order: "Pedido",
    orderTitle: "UVMS — Pedido",
    orderKicker: "Hoja de pedido",
    orderHeading: "Pedido",
    orderLead: "Una plancha por hoja. Imprímela y elige «Guardar como PDF», luego envía el archivo a saavento@gmail.com. En el asunto indica la referencia y tu nombre.",
    customer: "Cliente",
    name: "Nombre",
    email: "Correo",
    phone: "Teléfono",
    address: "Dirección",
    postal: "Código postal",
    city: "Ciudad",
    size: "Talla",
    delivery: "Entrega",
    post: "Envío incluido. Sólo envíos a Península Española.",
    included: "envío incluido",
    peninsula: "Sólo envíos a Península Española.",
    payment: "Pago",
    transfer: "Transferencia bancaria",
    bizum: "Bizum",
    cash: "Contra reembolso",
    designedSize: "Talla de esta edición",
    sizeOnly: "Esta edición se hizo solo en esta talla. No hay más tallas disponibles.",
    item: "Plancha",
    notes: "Notas",
    notesHint: "Opcional",
    reference: "Referencia",
    print: "Imprimir / guardar PDF",
    mailLine: "Envía este PDF a saavento@gmail.com",
  },
};

const PLATES = [
  {
    id: "00",
    price: 110,
    size: "M",
    title: { en: "All possible rainbows", es: "Todos los arcoiris posibles" },
    copy: {
      en: "Every 24-bit RGB color, printed as one field on the relaxed V-neck.",
      es: "Todos los colores RGB de 24 bits, impresos en un solo campo sobre el cuello de pico relajado.",
    },
  },
  {
    id: "01",
    price: 110,
    size: "L",
    title: { en: "All possible rainbows", es: "Todos los arcoiris posibles" },
    copy: {
      en: "Every 24-bit RGB color, printed as one field on the relaxed crew neck.",
      es: "Todos los colores RGB de 24 bits, impresos en un solo campo sobre el cuello redondo relajado.",
    },
  },
  {
    id: "02",
    price: 110,
    size: "M",
    title: { en: "ACGT Tricotte", es: "ACGT Tricotte" },
    copy: {
      en: "Nucleotide columns A, C, G, and T, knitted left to right and top to bottom on the relaxed V-neck.",
      es: "Columnas de nucleótidos A, C, G y T, tejidas de izquierda a derecha y de arriba abajo sobre el cuello de pico relajado.",
    },
  },
  {
    id: "03",
    price: 110,
    size: "L",
    title: { en: "ACGT Tricotte", es: "ACGT Tricotte" },
    copy: {
      en: "Nucleotide columns A, C, G, and T, knitted left to right and top to bottom on the relaxed crew neck.",
      es: "Columnas de nucleótidos A, C, G y T, tejidas de izquierda a derecha y de arriba abajo sobre el cuello redondo relajado.",
    },
  },
  {
    id: "04",
    price: 85,
    size: "L",
    title: { en: "Saturn V Exploded Stages", es: "Saturno V en despiece" },
    copy: {
      en: "Axonometric cut of the cryogenic propulsion components and stage attachment systems.",
      es: "Corte axonométrico de los componentes de propulsión criogénica y los sistemas de anclaje de etapas.",
    },
  },
  {
    id: "06",
    price: 110,
    size: "L",
    title: { en: "Escape velocity", es: "Velocidad de escape" },
    copy: {
      en: "Bonus stage print on the relaxed crew neck. Marked U V M S at the lower left.",
      es: "Estampa de fase extra sobre el cuello redondo relajado. Marcada U V M S en la esquina inferior izquierda.",
    },
  },
  {
    id: "07",
    price: 110,
    size: "M",
    title: { en: "Starship 42 — Don't Panic", es: "Starship 42 — No entres en pánico" },
    copy: {
      en: "Starship Flight 15 at the tower, printed on the relaxed V-neck. Marked 42 and Don't Panic.",
      es: "Starship del vuelo 15 en la torre, impresa sobre el cuello de pico relajado. Marcada 42 y Don't Panic.",
    },
  },
  {
    id: "08",
    price: 85,
    size: "M",
    title: { en: "Trajectory Telemetry", es: "Telemetría de trayectoria" },
    copy: {
      en: "Tabular readings of altitude, nozzle thrust, and geodetic azimuth.",
      es: "Lecturas tabulares de altitud, empuje de toberas e inclinación de acimut geodésico.",
    },
  },
  {
    id: "09",
    price: 85,
    size: "L",
    title: { en: "Vector Matrix Ratio", es: "Matriz vectorial" },
    copy: {
      en: "Orthogonal modular grid with tangent traces and nodal points of formal balance.",
      es: "Rejilla ortogonal modular con trazado de tangentes y puntos nodales de equilibrio formal.",
    },
  },
  {
    id: "11",
    price: 110,
    size: "M",
    title: { en: "Escape velocity", es: "Velocidad de escape" },
    copy: {
      en: "Bonus stage print on the relaxed V-neck. Marked U V M S at the lower left.",
      es: "Estampa de fase extra sobre el cuello de pico relajado. Marcada U V M S en la esquina inferior izquierda.",
    },
  },
];

function storedLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "es") return saved;
  } catch {
    /* private mode */
  }
  return "es";
}

let lang = storedLang();

function money(value) {
  return `€${value.toFixed(2)}`;
}

function apply(next, render) {
  lang = next;
  const text = COPY[lang];
  document.documentElement.lang = text.htmlLang;
  document.title = document.body.dataset.page === "order" ? text.orderTitle : text.title;
  for (const node of document.querySelectorAll("[data-i18n]")) {
    const key = node.dataset.i18n;
    const value = typeof text[key] === "function" ? text[key](PLATES.length) : text[key];
    if (value == null) continue;
    if (node.dataset.i18nAttr) node.setAttribute(node.dataset.i18nAttr, value);
    else node.textContent = value;
  }
  const toggle = document.querySelector("[data-lang-toggle]");
  if (toggle) toggle.setAttribute("aria-label", text.langLabel);
  for (const button of document.querySelectorAll("[data-lang]")) {
    button.setAttribute("aria-pressed", button.dataset.lang === lang ? "true" : "false");
  }
  if (render) render(text, lang);
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    /* private mode */
  }
}

function mount(render) {
  const toggle = document.querySelector("[data-lang-toggle]");
  if (toggle) {
    toggle.addEventListener("click", (event) => {
      const button = event.target.closest("[data-lang]");
      if (!button || button.dataset.lang === lang) return;
      apply(button.dataset.lang, render);
    });
  }
  apply(lang, render);
}

window.UVMS = { COPY, PLATES, FOLDED, FLAT, BUST, bust, plateImage, money, mount };
