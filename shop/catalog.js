const grid = document.querySelector("[data-grid]");

function card(plate, text, lang) {
  const article = document.createElement("article");
  article.className = "card";
  article.innerHTML = `
    <div class="plate">
      <img class="folded" alt="${text.alt(plate.id, plate.size)}" src="${UVMS.plateImage(plate)}">
      <span class="edition">SPEC-${plate.id}</span>
    </div>
    <div class="card-body">
      <div>
        <h2>${plate.title[lang]}</h2>
        <p>${plate.copy[lang]}</p>
      </div>
      <div class="card-foot">
        <span class="price">${UVMS.money(plate.price)} <em>${text.included}</em></span>
        <a class="acquire" href="order.html?spec=${plate.id}">${text.acquire}</a>
      </div>
    </div>`;
  return article;
}

UVMS.mount((text, lang) => {
  grid.replaceChildren(...UVMS.PLATES.map((plate) => card(plate, text, lang)));
});
