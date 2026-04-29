/* ============================================
   RG Arte en Soldadura — main.js
   ============================================ */

const WHATSAPP_NUM = '56974009096';

// ── Filtro por categoría ──────────────────────
const chips = document.querySelectorAll('.cat-chip');
const cards = document.querySelectorAll('.producto-card');

chips.forEach(chip => {
  chip.addEventListener('click', () => {
    chips.forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    const cat = chip.dataset.cat;
    cards.forEach(card => {
      if (cat === 'todos' || card.dataset.cat === cat) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// ── Modal encargo ─────────────────────────────
const modal = document.getElementById('modal-encargo');
const modalProducto = document.getElementById('modal-producto-nombre');
const modalCantidad = document.getElementById('modal-cantidad');
const modalNombre   = document.getElementById('modal-nombre');
const modalMensaje  = document.getElementById('modal-mensaje');

function abrirModal(nombreProducto) {
  modalProducto.textContent = nombreProducto;
  modalNombre.value   = '';
  modalCantidad.value = '1';
  modalMensaje.value  = '';
  modal.classList.add('visible');
  document.body.style.overflow = 'hidden';
}

function cerrarModal() {
  modal.classList.remove('visible');
  document.body.style.overflow = '';
}

// Cerrar al hacer click fuera del modal
modal.addEventListener('click', (e) => {
  if (e.target === modal) cerrarModal();
});

document.getElementById('btn-close-modal').addEventListener('click', cerrarModal);

// Enviar por WhatsApp
document.getElementById('btn-enviar-wa').addEventListener('click', () => {
  const producto  = modalProducto.textContent;
  const cantidad  = modalCantidad.value || '1';
  const nombre    = modalNombre.value.trim();
  const mensaje   = modalMensaje.value.trim();

  let texto = `Hola RG Arte en Soldadura 👋\n\nMe interesa hacer un encargo:\n`;
  texto += `• *Producto:* ${producto}\n`;
  texto += `• *Cantidad:* ${cantidad}\n`;
  if (nombre)   texto += `• *Mi nombre:* ${nombre}\n`;
  if (mensaje)  texto += `• *Detalles:* ${mensaje}\n`;
  texto += `\n¿Podrían darme más información? ¡Gracias!`;

  const url = `https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(texto)}`;
  window.open(url, '_blank');
  cerrarModal();
});

// ── Botones encargar ──────────────────────────
document.querySelectorAll('.btn-encargar').forEach(btn => {
  btn.addEventListener('click', () => {
    const nombre = btn.dataset.producto;
    abrirModal(nombre);
  });
});

// ── WhatsApp directo navbar ───────────────────
document.querySelectorAll('.wa-directo').forEach(el => {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    const texto = '¡Hola RG Arte en Soldadura! Me contacto desde su catálogo web 👋';
    window.open(`https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(texto)}`, '_blank');
  });
});

// ── Scroll reveal ─────────────────────────────
const observer = new IntersectionObserver(
  (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
  { threshold: 0.08 }
);
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
