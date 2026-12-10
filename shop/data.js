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
    title: "UVMS — White / Carbon",
    version: "[ Version / spec:0.1 ]",
    contact: "Contact",
    langLabel: "Language",
    kicker: "Edition 1/1",
    heading: "White / Carbon",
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
    post: "Every order is shipped by mail.",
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
    title: "UVMS — Blanco / Carbono",
    version: "[ Versión / spec:0.1 ]",
    contact: "Contacto",
    langLabel: "Idioma",
    kicker: "Edición 1/1",
    heading: "Blanco / Carbono",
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
    post: "Todos los pedidos se envían por correo.",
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
    price: 85,
    size: "M",
    title: { en: "UVMS Archival 1/1", es: "UVMS archivo 1/1" },
    copy: {
      en: "Swiss screen print on 280 GSM Supima cotton with matte carbon ink, D-Max 3.8.",
      es: "Prensa serigráfica de precisión suiza sobre algodón Supima 280 GSM con tinta de carbón mate D-Max 3.8.",
    },
  },
  {
    id: "01",
    price: 85,
    size: "L",
    title: { en: "3:5 Worm Ratio", es: "Proporción 3:5" },
    copy: {
      en: "Axial proportion diagram of the continuous logotype, set to 1975 NASA metric tolerances.",
      es: "Diagrama de proporciones axiales del logotipo continuo, con tolerancias métricas NASA 1975.",
    },
  },
  {
    id: "02",
    price: 95,
    size: "M",
    title: { en: "Translunar Injection", es: "Inyección translunar" },
    copy: {
      en: "Orbital path calculations with the S-IVB propellant schematic and geocentric insertion marks.",
      es: "Cálculos de trayectoria orbital con la esquemática de combustible S-IVB y los hitos de inserción geocéntrica.",
    },
  },
  {
    id: "03",
    price: 85,
    size: "L",
    title: { en: "Neoclassical & Helvetica", es: "Neoclásico y Helvetica" },
    copy: {
      en: "Swiss typographic hierarchy drawn from the Danne & Blackburn specifications.",
      es: "Composición suiza de jerarquías tipográficas según las especificaciones de Danne & Blackburn.",
    },
  },
  {
    id: "04",
    price: 95,
    size: "L",
    title: { en: "Saturn V Exploded Stages", es: "Saturno V en despiece" },
    copy: {
      en: "Axonometric cut of the cryogenic propulsion components and stage attachment systems.",
      es: "Corte axonométrico de los componentes de propulsión criogénica y los sistemas de anclaje de etapas.",
    },
  },
  {
    id: "05",
    price: 85,
    size: "M",
    title: { en: "Voyager Golden Record", es: "Disco de oro del Voyager" },
    copy: {
      en: "Pulsar frequency map and the binary code of the hydrogen transition.",
      es: "Mapa de frecuencias de púlsares y el código binario de las transiciones atómicas del hidrógeno.",
    },
  },
  {
    id: "06",
    price: 85,
    size: "L",
    title: { en: "Mission Control Console", es: "Consola de control" },
    copy: {
      en: "Vector drawing of the flight controls and the CRT switch panel at Houston.",
      es: "Dibujo vectorial de los mandos de vuelo y el panel de conmutadores CRT del centro espacial de Houston.",
    },
  },
  {
    id: "07",
    price: 95,
    size: "M",
    title: { en: "Lunar Orbit Insertion", es: "Inserción en órbita lunar" },
    copy: {
      en: "Kinematic diagram of the deceleration and gravity capture on the far side of the Moon.",
      es: "Diagrama cinemático de la desaceleración y la captura gravitatoria en la cara oculta de la Luna.",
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
    id: "10",
    price: 95,
    size: "L",
    title: { en: "Geometric Proportion", es: "Proporción geométrica" },
    copy: {
      en: "Harmonic development of inner and outer radii, with a 60° cut.",
      es: "Desarrollo armónico de los radios de curvatura interior y exterior, con un corte de 60°.",
    },
  },
  {
    id: "11",
    price: 95,
    size: "M",
    title: { en: "Canonical Standards", es: "Estándares canónicos" },
    copy: {
      en: "Definitive specification of contrast, ink tolerance, and millimetric 1/1 registration.",
      es: "Especificación definitiva de contrastes, tolerancias de tinta y registro milimétrico 1/1.",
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
