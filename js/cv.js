// ============================================
// CV.JS — Scripts de cv.html
// Frank Niler Ambrosio Sanchez | Portfolio
// ============================================

// ── Foto de perfil (sincronizada con sessionStorage) ──
const photoInput      = document.getElementById('photoInput');
const cvProfilePhoto  = document.getElementById('cvProfilePhoto');
const cvPhotoContainer = document.getElementById('cvPhotoContainer');

// Cargar foto guardada si existe
const saved = sessionStorage.getItem('profilePhoto');
if (saved) {
  cvProfilePhoto.src = saved;
  cvPhotoContainer.classList.add('has-photo');
}

document.querySelector('.photo-hint').addEventListener('click', () => photoInput.click());
document.getElementById('cvPhotoBtn').addEventListener('click', () => photoInput.click());

photoInput.addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file || !file.type.match('image.*')) return;

  const reader = new FileReader();
  reader.onload = ev => {
    cvProfilePhoto.src = ev.target.result;
    cvPhotoContainer.classList.add('has-photo');
    sessionStorage.setItem('profilePhoto', ev.target.result);
  };
  reader.readAsDataURL(file);
});
