const form = document.querySelector("[data-order]");
const list = document.querySelector("[data-items]");
const preset = new URLSearchParams(location.search).get("spec");

const stamp = new Date();
const pad = (value) => String(value).padStart(2, "0");
document.querySelector("[data-ref]").textContent =
  `UVMS-${stamp.getFullYear()}${pad(stamp.getMonth() + 1)}${pad(stamp.getDate())}-${pad(stamp.getHours())}${pad(stamp.getMinutes())}`;

let currentLang = "es";

function fileName(lang) {
  const ref = document.querySelector("[data-ref]").textContent.trim();
  const selected = form.querySelector("input[name=item]:checked");
  const plate = selected && UVMS.PLATES.find((item) => item.id === selected.value);
  if (!plate) return lang === "en" ? `UVMS order ${ref}` : `UVMS pedido ${ref}`;
  const name = plate.title[lang].replace(/[\\/:*?"<>|]/g, "-");
  return `UVMS SPEC-${plate.id} ${name} ${ref}`;
}

function renderItems(text, lang) {
  currentLang = lang;
  const current = form.querySelector("input[name=item]:checked");
  const selected = (current && current.value) || preset || "";
  list.replaceChildren(
    ...UVMS.PLATES.map((plate) => {
      const label = document.createElement("label");
      label.className = "pick";
      label.innerHTML = `
        <input type="radio" name="item" value="${plate.id}" required>
        <img src="${UVMS.plateImage(plate)}" alt="${text.alt(plate.id, plate.size)}">
        <span class="pick-copy">
          <span class="pick-id">SPEC-${plate.id}</span>
          <span class="pick-name">${plate.title[lang]}</span>
        </span>
        <span class="pick-size">${plate.size}</span>
        <span class="pick-price">${UVMS.money(plate.price)} <small>${text.included}</small></span>`;
      if (plate.id === selected) label.querySelector("input").checked = true;
      return label;
    })
  );
  document.title = fileName(lang);
  showSize();
}

function showSize() {
  const note = document.querySelector("[data-edition-size]");
  const selected = form.querySelector("input[name=item]:checked");
  const plate = selected && UVMS.PLATES.find((item) => item.id === selected.value);
  note.hidden = !plate;
  if (!plate) return;
  note.querySelector("[data-size-value]").textContent = plate.size;
  const photo = note.querySelector("[data-size-bust]");
  photo.src = UVMS.plateImage(plate);
  photo.alt = UVMS.COPY[currentLang].alt(plate.id, plate.size);
}

form.addEventListener("change", (event) => {
  if (event.target.name !== "item") return;
  document.title = fileName(currentLang);
  showSize();
});

window.addEventListener("beforeprint", () => {
  document.title = fileName(currentLang);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  document.title = fileName(currentLang);
  window.print();
});

UVMS.mount(renderItems);
