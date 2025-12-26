const restaurants = [
  {
    id: "don-lucho",
    name: "Hornado Don Lucho",
    category: "Hornado",
    zone: "Sangolquí",
    address: "Av. Principal & Calle 3 (demo)",
    rating: 4.7,
    price: "$$",
    points: 120,
    desc: "Hornado tradicional, porciones grandes y buena atención. Ideal para ruta de fin de semana.",
    tags: ["Tradicional", "Porción grande", "Local favorito"],
    hours: [
      ["Lun–Vie", "09:00–18:00"],
      ["Sáb", "09:00–17:00"],
      ["Dom", "09:00–16:00"],
    ],
    bonus: "+20 bonus del spot",
  },
  {
    id: "la-fria",
    name: "Helados La Fría",
    category: "Helados",
    zone: "Conocoto",
    address: "Parque Central (demo)",
    rating: 4.6,
    price: "$",
    points: 90,
    desc: "Helados artesanales y sabores de temporada. Perfecto para sumar puntos rápido.",
    tags: ["Artesanal", "Temporada", "Familiar"],
    hours: [
      ["Lun–Jue", "11:00–20:00"],
      ["Vie–Dom", "11:00–21:00"],
    ],
    bonus: "+10 bonus del spot",
  },
  {
    id: "pizza-roma",
    name: "Pizza Roma",
    category: "Pizza",
    zone: "San Rafael",
    address: "Centro Comercial (demo)",
    rating: 4.5,
    price: "$$",
    points: 110,
    desc: "Pizzas al horno con combos para compartir. Suele tener retos semanales activos.",
    tags: ["Horno", "Combos", "Para compartir"],
    hours: [
      ["Todos los días", "12:00–22:00"],
    ],
    bonus: "+15 bonus del spot",
  },
  {
    id: "cafe-nube",
    name: "Café Nube",
    category: "Cafetería",
    zone: "Sangolquí",
    address: "Zona Universitaria (demo)",
    rating: 4.8,
    price: "$$",
    points: 140,
    desc: "Café de especialidad, postres y ambiente para estudiar. Bonus alto por reseñas con foto.",
    tags: ["Especialidad", "Postres", "Ambiente"],
    hours: [
      ["Lun–Vie", "07:30–20:00"],
      ["Sáb–Dom", "08:30–19:00"],
    ],
    bonus: "+30 bonus del spot",
  },
  {
    id: "tacos-bravos",
    name: "Tacos Bravos",
    category: "Mexicana",
    zone: "Conocoto",
    address: "Av. 1 (demo)",
    rating: 4.4,
    price: "$$",
    points: 100,
    desc: "Tacos, burritos y salsas picantes. Ideal para completar categoría internacional.",
    tags: ["Picante", "Salsas", "Reto semanal"],
    hours: [
      ["Mar–Dom", "12:00–22:00"],
      ["Lun", "Cerrado"],
    ],
    bonus: "+12 bonus del spot",
  },
  {
    id: "la-parrilla",
    name: "La Parrilla del Valle",
    category: "Parrillada",
    zone: "San Rafael",
    address: "Ruta principal (demo)",
    rating: 4.6,
    price: "$$$",
    points: 160,
    desc: "Carnes a la parrilla y platos fuertes. Check-in con foto suma bastante XP.",
    tags: ["Carnes", "Familiar", "Premium"],
    hours: [
      ["Mié–Dom", "12:00–23:00"],
      ["Lun–Mar", "Cerrado"],
    ],
    bonus: "+35 bonus del spot",
  },
];

const grid = document.getElementById("cardsGrid");
const searchInput = document.getElementById("searchInput");

const modalBackdrop = document.getElementById("modalBackdrop");
const modalClose = document.getElementById("modalClose");
const modalSecondary = document.getElementById("modalSecondary");

const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalSubtitle = document.getElementById("modalSubtitle");
const modalRating = document.getElementById("modalRating");
const modalPoints = document.getElementById("modalPoints");
const modalPrice = document.getElementById("modalPrice");
const modalDesc = document.getElementById("modalDesc");
const modalTags = document.getElementById("modalTags");
const modalHours = document.getElementById("modalHours");
const modalReward = document.getElementById("modalReward");

const yearEl = document.getElementById("year");
yearEl.textContent = new Date().getFullYear();

// menú móvil
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn?.addEventListener("click", () => {
  const isHidden = mobileMenu.hasAttribute("hidden");
  if (isHidden) mobileMenu.removeAttribute("hidden");
  else mobileMenu.setAttribute("hidden", "");
});

// render cards
function render(list) {
  grid.innerHTML = "";
  list.forEach((r) => {
    const el = document.createElement("article");
    el.className = "card spot";
    el.setAttribute("data-id", r.id);

    el.innerHTML = `
      <div class="spot-top">
        <div>
          <div class="tag">${escapeHtml(r.category)}</div>
          <div class="spot-name">${escapeHtml(r.name)}</div>
          <div class="spot-sub">${escapeHtml(r.zone)} · ⭐ ${r.rating} · ${escapeHtml(r.price)}</div>
        </div>
        <div class="chip">+${r.points} pts</div>
      </div>

      <div class="spot-meta">
        ${r.tags.slice(0, 3).map(t => `<span class="chip">${escapeHtml(t)}</span>`).join("")}
      </div>

      <p class="muted">${escapeHtml(r.desc)}</p>
      <span class="chip">Ver perfil</span>
    `;

    el.addEventListener("click", () => openModal(r.id));
    grid.appendChild(el);
  });
}

function openModal(id) {
  const r = restaurants.find(x => x.id === id);
  if (!r) return;

  modalCategory.textContent = r.category;
  modalTitle.textContent = r.name;
  modalSubtitle.textContent = `${r.address} · ${r.zone}`;

  modalRating.textContent = r.rating;
  modalPoints.textContent = `+${r.points}`;
  modalPrice.textContent = r.price;

  modalDesc.textContent = r.desc;

  modalTags.innerHTML = "";
  r.tags.forEach(t => {
    const tag = document.createElement("span");
    tag.className = "chip";
    tag.textContent = t;
    modalTags.appendChild(tag);
  });

  modalHours.innerHTML = "";
  r.hours.forEach(([d, h]) => {
    const row = document.createElement("div");
    row.className = "hr";
    row.innerHTML = `<span>${escapeHtml(d)}</span><span>${escapeHtml(h)}</span>`;
    modalHours.appendChild(row);
  });

  // recompensa demo: check-in base + bonus del spot
  modalReward.textContent = "+50 (base) " + r.bonus;

  modalBackdrop.removeAttribute("hidden");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modalBackdrop.setAttribute("hidden", "");
  document.body.style.overflow = "";
}

modalClose?.addEventListener("click", closeModal);
modalSecondary?.addEventListener("click", closeModal);
modalBackdrop?.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modalBackdrop.hasAttribute("hidden")) closeModal();
});

// búsqueda simple
searchInput?.addEventListener("input", (e) => {
  const q = (e.target.value || "").toLowerCase().trim();
  const filtered = restaurants.filter(r =>
    r.name.toLowerCase().includes(q) ||
    r.category.toLowerCase().includes(q) ||
    r.zone.toLowerCase().includes(q)
  );
  render(filtered);
});

// helpers
function escapeHtml(str){
  return String(str)
    .replaceAll("&","&amp;")
    .replaceAll("<","&lt;")
    .replaceAll(">","&gt;")
    .replaceAll('"',"&quot;")
    .replaceAll("'","&#039;");
}

// init
render(restaurants);
