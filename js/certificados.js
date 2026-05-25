// ============================================
// CERTIFICADOS.JS — Scripts de certificados.html
// Frank Niler Ambrosio Sanchez | Portfolio
// ============================================

// ── Filtro de categorías ──
function filterCerts(cat, btn) {
  // Actualizar botones activos
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  // Mostrar / ocultar categorías
  const cats = document.querySelectorAll('.cert-category');
  let visible = 0;

  cats.forEach(c => {
    if (cat === 'all' || c.dataset.cat === cat) {
      c.style.display = '';
      visible += c.querySelectorAll('.cert-card').length;
    } else {
      c.style.display = 'none';
    }
  });

  document.getElementById('filterCount').textContent = visible + ' certificados';
}
