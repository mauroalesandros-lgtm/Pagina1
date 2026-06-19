const data = [
  {
    id: 1001, n: 'Espada del Dragón', p: 150, r: 'Legendario', cat: 'armas',
    img: 'img/espada.svg', stock: 3,
    desc: 'Forjada con escamas de dragón. Inflige daño de fuego en cada golpe.',
    stats: { ataque: 85, velocidad: 60, magia: 20 }
  },
  {
    id: 1002, n: 'Poción Arcana', p: 45, r: 'Épico', cat: 'magia',
    img: 'img/pocion.svg', stock: 15,
    desc: 'Restaura 500 puntos de maná. Brilla con una luz azul mística.',
    stats: { mana: 90, duracion: 60, potencia: 70 }
  },
  {
    id: 1003, n: 'Figura del Mago', p: 90, r: 'Raro', cat: 'coleccionables',
    img: 'img/figura.svg', stock: 7,
    desc: 'Figura coleccionable del Gran Mago Arquímedes. Edición limitada.',
    stats: { rareza: 75, coleccion: 80, valor: 70 }
  },
  {
    id: 1004, n: 'Escudo Sagrado', p: 200, r: 'Legendario', cat: 'armadura',
    img: 'img/escudo.svg', stock: 2,
    desc: 'Bendecido por los dioses. Refleja automáticamente los hechizos oscuros.',
    stats: { defensa: 90, magia: 50, durabilidad: 95 }
  },
  {
    id: 1005, n: 'Arco Élfico', p: 120, r: 'Épico', cat: 'armas',
    img: 'img/arco.svg', stock: 5,
    desc: 'Tallado en madera de árbol milenario élfico. Las flechas viajan a la velocidad de la luz.',
    stats: { ataque: 70, precision: 95, velocidad: 88 }
  },
  {
    id: 1006, n: 'Bastón del Hechicero', p: 175, r: 'Legendario', cat: 'magia',
    img: 'img/baston.svg', stock: 4,
    desc: 'Canaliza energía arcana pura. Amplifica todos los hechizos en un 200%.',
    stats: { magia: 95, mana: 85, sabiduria: 90 }
  },
  {
    id: 1007, n: 'Casco Enano', p: 80, r: 'Raro', cat: 'armadura',
    img: 'img/casco.svg', stock: 8,
    desc: 'Forjado en las profundidades de las montañas por maestros herreros enanos.',
    stats: { defensa: 65, durabilidad: 90, peso: 55 }
  },
  {
    id: 1008, n: 'Anillo del Poder', p: 300, r: 'Mítico', cat: 'magia',
    img: 'img/anillo.svg', stock: 1,
    desc: 'Artefacto único. Otorga control absoluto sobre los elementos a su portador.',
    stats: { poder: 100, magia: 100, sabiduria: 85 }
  },
  {
    id: 1009, n: 'Hacha del Berserker', p: 135, r: 'Épico', cat: 'armas',
    img: 'img/hacha.svg', stock: 6,
    desc: 'Cada golpe inflige más daño que el anterior. Perfecta para guerreros salvajes.',
    stats: { ataque: 90, critico: 65, velocidad: 45 }
  },
  {
    id: 1010, n: 'Pergamino Arcano', p: 35, r: 'Común', cat: 'magia',
    img: 'img/pergamino.svg', stock: 20,
    desc: 'Contiene un poderoso hechizo de nivel 5. Se consume al utilizarse.',
    stats: { poder: 40, alcance: 60, nivel: 50 }
  },
  {
    id: 1011, n: 'Armadura de Escamas', p: 250, r: 'Legendario', cat: 'armadura',
    img: 'img/armadura.svg', stock: 2,
    desc: 'Construida con escamas de dragón negro. Completamente resistente al fuego.',
    stats: { defensa: 88, magia: 35, durabilidad: 92 }
  },
  {
    id: 1012, n: 'Cristal Mágico', p: 65, r: 'Raro', cat: 'coleccionables',
    img: 'img/cristal.svg', stock: 10,
    desc: 'Absorbe energía mágica del entorno y la almacena. Brilla en la oscuridad.',
    stats: { poder: 55, absorcion: 70, pureza: 80 }
  }
];

const rarityOrder = { 'Común': 0, 'Raro': 1, 'Épico': 2, 'Legendario': 3, 'Mítico': 4 };
const rarityClass = { 'Común': 'comun', 'Raro': 'raro', 'Épico': 'epico', 'Legendario': 'legendario', 'Mítico': 'mitico' };

let cart = {};
let currentCategory = 'todos';

function render(arr) {
  if (arr === undefined) arr = getFiltered();
  const grid = document.getElementById('productos');
  const noResults = document.getElementById('noResults');

  if (arr.length === 0) {
    grid.innerHTML = '';
    noResults.style.display = 'flex';
    return;
  }

  noResults.style.display = 'none';
  const rc = rarityClass;

  grid.innerHTML = arr.map(x => {
    const inCart = cart[x.id] || 0;
    const cls = rc[x.r] || 'comun';
    return `
      <div class="card rarity-${cls}" onclick="openModal(${x.id})">
        <div class="card-rarity-badge">${x.r}</div>
        <div class="card-img-wrap">
          <img src="${x.img}" alt="${x.n}" loading="lazy">
          ${x.stock <= 2 ? `<div class="stock-warning">¡Solo ${x.stock}!</div>` : ''}
        </div>
        <div class="card-body">
          <h3>${x.n}</h3>
          <p class="card-desc">${x.desc}</p>
          <div class="card-footer">
            <span class="price">💰 $${x.p}</span>
            <button class="add-btn${inCart ? ' in-cart' : ''}" onclick="event.stopPropagation(); add(${x.id})">
              ${inCart ? `+Agregar (${inCart})` : 'Agregar'}
            </button>
          </div>
        </div>
      </div>`;
  }).join('');
}

function add(id) {
  const p = data.find(x => x.id === id);
  cart[id] = (cart[id] || 0) + 1;
  updateCart();
  showToast(`✨ ${p.n} agregado!`, 'success');
  render();
}

function updateCart() {
  const ul = document.getElementById('carrito');
  const entries = Object.entries(cart);

  if (entries.length === 0) {
    ul.innerHTML = '<li class="empty-cart">Tu carrito está vacío</li>';
    const badge = document.getElementById('cartBadge');
    badge.style.display = 'none';
    document.getElementById('total').innerText = '0';
    return;
  }

  ul.innerHTML = entries.map(([id, qty]) => {
    const p = data.find(x => x.id == id);
    return `
      <li class="cart-item">
        <img src="${p.img}" alt="${p.n}" class="cart-img">
        <div class="cart-item-info">
          <span class="cart-item-name">${p.n}</span>
          <span class="cart-item-price">$${p.p * qty}</span>
        </div>
        <div class="cart-qty">
          <button onclick="changeQty(${id}, -1)">−</button>
          <span>${qty}</span>
          <button onclick="changeQty(${id}, +1)">+</button>
        </div>
        <button class="remove-item" onclick="removeItem(${id})" title="Quitar">🗑️</button>
      </li>`;
  }).join('');

  const totalQty = Object.values(cart).reduce((a, b) => a + b, 0);
  const totalPrice = Object.entries(cart).reduce((acc, [id, qty]) => {
    return acc + data.find(x => x.id == id).p * qty;
  }, 0);

  const badge = document.getElementById('cartBadge');
  badge.innerText = totalQty;
  badge.style.display = 'flex';
  document.getElementById('total').innerText = totalPrice;
}

function changeQty(id, delta) {
  const next = (cart[id] || 0) + delta;
  if (next <= 0) delete cart[id];
  else cart[id] = next;
  updateCart();
  render();
}

function removeItem(id) {
  delete cart[id];
  updateCart();
  render();
}

function clearCart() {
  cart = {};
  updateCart();
  render();
}

function checkout() {
  if (Object.keys(cart).length === 0) {
    showToast('⚠️ Tu carrito está vacío', 'warning');
    return;
  }
  showToast('🎉 ¡Compra realizada con éxito! ¡Que el destino te acompañe!', 'success');
  cart = {};
  updateCart();
  render();
}

function filtrar() {
  const val = document.getElementById('buscar').value;
  document.getElementById('clearBtn').style.display = val ? 'block' : 'none';
  render(getFiltered());
}

function getFiltered() {
  let arr = [...data];

  const search = document.getElementById('buscar').value.toLowerCase().trim();
  if (search) {
    arr = arr.filter(x =>
      x.n.toLowerCase().includes(search) ||
      x.r.toLowerCase().includes(search) ||
      x.cat.toLowerCase().includes(search) ||
      x.desc.toLowerCase().includes(search)
    );
  }

  if (currentCategory !== 'todos') arr = arr.filter(x => x.cat === currentCategory);

  const rarity = document.getElementById('rarityFilter').value;
  if (rarity) arr = arr.filter(x => x.r === rarity);

  const sort = document.getElementById('sortFilter').value;
  if (sort === 'price-asc')  arr.sort((a, b) => a.p - b.p);
  if (sort === 'price-desc') arr.sort((a, b) => b.p - a.p);
  if (sort === 'name')       arr.sort((a, b) => a.n.localeCompare(b.n));
  if (sort === 'rarity')     arr.sort((a, b) => rarityOrder[b.r] - rarityOrder[a.r]);

  return arr;
}

function setCategory(cat, evt) {
  currentCategory = cat;
  document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
  evt.target.classList.add('active');
  render(getFiltered());
}

function clearSearch() {
  document.getElementById('buscar').value = '';
  document.getElementById('clearBtn').style.display = 'none';
  render(getFiltered());
}

function resetFilters() {
  document.getElementById('buscar').value = '';
  document.getElementById('clearBtn').style.display = 'none';
  document.getElementById('rarityFilter').value = '';
  document.getElementById('sortFilter').value = '';
  currentCategory = 'todos';
  document.querySelectorAll('.filter-btn').forEach((btn, i) => btn.classList.toggle('active', i === 0));
  render(data);
}

function toggleCart() {
  document.getElementById('cartSidebar').classList.toggle('open');
  document.getElementById('cartBackdrop').classList.toggle('open');
}

function openModal(id) {
  const p = data.find(x => x.id === id);
  const rc = rarityClass[p.r] || 'comun';

  document.getElementById('modalBody').innerHTML = `
    <div class="modal-img">
      <img src="${p.img}" alt="${p.n}">
    </div>
    <div class="modal-info">
      <div class="modal-rarity rt-${rc}">${p.r}</div>
      <h2>${p.n}</h2>
      <p class="modal-desc">${p.desc}</p>
      <div class="modal-stats">
        ${Object.entries(p.stats).map(([k, v]) => `
          <div class="stat-bar">
            <span>${k}</span>
            <div class="bar-wrap"><div class="bar-fill" data-w="${v}" style="width:0;background:${statColor(k)}"></div></div>
            <span>${v}</span>
          </div>`).join('')}
      </div>
      <div class="modal-meta">
        <span>💰 <strong>$${p.p}</strong></span>
        <span>📦 Stock: <strong>${p.stock}</strong></span>
        <span>✨ <strong>${p.cat.charAt(0).toUpperCase() + p.cat.slice(1)}</strong></span>
      </div>
      <button class="modal-add-btn" onclick="add(${p.id}); closeModalBtn()">🛒 Agregar al Carrito</button>
    </div>`;

  document.getElementById('productModal').classList.add('open');

  setTimeout(() => {
    document.querySelectorAll('#modalBody .bar-fill').forEach(bar => {
      bar.style.width = bar.dataset.w + '%';
    });
  }, 60);
}

function statColor(key) {
  const m = {
    ataque: '#f87171', defensa: '#4ade80', magia: '#a78bfa',
    mana: '#60a5fa', velocidad: '#fde68a', poder: '#f472b6',
    precision: '#34d399', critico: '#fb923c', durabilidad: '#2dd4bf',
    sabiduria: '#c084fc', rareza: '#e879f9', coleccion: '#a78bfa',
    valor: '#fbbf24', absorcion: '#22d3ee', pureza: '#86efac',
    nivel: '#fcd34d', alcance: '#6ee7b7', potencia: '#c4b5fd',
    duracion: '#93c5fd', peso: '#d1d5db'
  };
  return m[key] || '#94a3b8';
}

function closeModalOverlay(e) {
  if (e.target === document.getElementById('productModal')) closeModalBtn();
}

function closeModalBtn() {
  document.getElementById('productModal').classList.remove('open');
}

function showToast(msg, type) {
  const c = document.getElementById('toastContainer');
  const t = document.createElement('div');
  t.className = `toast toast-${type || 'info'}`;
  t.textContent = msg;
  c.appendChild(t);
  requestAnimationFrame(() => { requestAnimationFrame(() => t.classList.add('show')); });
  setTimeout(() => {
    t.classList.remove('show');
    setTimeout(() => t.remove(), 320);
  }, 2800);
}

function initParticles() {
  const icons = ['✨', '⭐', '💫', '🌟', '✦', '⚡'];
  const container = document.getElementById('heroParticles');
  for (let i = 0; i < 22; i++) {
    const p = document.createElement('span');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.animationDelay = (Math.random() * 6) + 's';
    p.style.animationDuration = (4 + Math.random() * 5) + 's';
    p.style.fontSize = (12 + Math.random() * 10) + 'px';
    p.textContent = icons[Math.floor(Math.random() * icons.length)];
    container.appendChild(p);
  }
}

// Init
render(data);
updateCart();
initParticles();
