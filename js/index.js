// ============================================
// INDEX.JS — Scripts de index.html
// Frank Niler Ambrosio Sanchez | Portfolio
// ============================================

// ── Menú hamburguesa (móvil) ──
document.getElementById('menuBtn').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});

// ── Foto de perfil (persiste en sessionStorage) ──
const heroBtn       = document.getElementById('heroPhotoBtn');
const heroInput     = document.getElementById('heroPhotoInput');
const heroContainer = document.getElementById('heroPhotoContainer');
const heroImg       = document.getElementById('heroProfilePhoto');

// Cargar foto guardada si existe
const savedPhoto = sessionStorage.getItem('profilePhoto');
if (savedPhoto) {
  heroImg.src = savedPhoto;
  heroContainer.classList.add('has-photo');
}

heroBtn.addEventListener('click', () => { heroInput.click(); });

heroInput.addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file || !file.type.match('image.*')) return;

  const reader = new FileReader();
  reader.onload = ev => {
    heroImg.src = ev.target.result;
    heroContainer.classList.add('has-photo');
    sessionStorage.setItem('profilePhoto', ev.target.result);
  };
  reader.readAsDataURL(file);
});
