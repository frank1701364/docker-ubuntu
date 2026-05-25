# 🌐 Frank Niler Ambrosio Sanchez — Portfolio Web

## 📁 Estructura de Archivos

```
frank_web_v2/
│
├── index.html              ← Página principal (Portfolio / Landing page)
├── cv.html                 ← Curriculum Vitae completo
├── certificados.html       ← Galería de certificados profesionales (nueva)
│
└── certificados/           ← Páginas individuales de cada certificado
    ├── 01-aws-solutions-architect.html
    ├── 02-aws-developer.html
    ├── 03-aws-security.html
    ├── 04-aws-devops.html
    ├── 05-gcp-cloud-architect.html
    ├── 06-gcp-ml-engineer.html
    ├── 07-gcp-data-engineer.html
    ├── 08-azure-devops.html
    ├── 09-azure-security.html
    ├── 10-azure-solutions-architect.html
    ├── 11-cisco-ccnp.html
    ├── 12-cisco-cyberops.html
    ├── 13-cisco-ccna.html
    ├── 14-ceh.html
    ├── 15-oscp.html
    ├── 16-comptia-security.html
    ├── 17-cka.html
    ├── 18-ckad.html
    ├── 19-terraform.html
    ├── 20-linux-lfce.html
    ├── 21-oracle-dba.html
    ├── 22-oracle-cloud.html
    ├── 23-mongodb.html
    ├── 24-ibm-ai.html
    ├── 25-ibm-data-science.html
    ├── 26-ibm-cybersecurity.html
    ├── 27-meta-backend.html
    ├── 28-meta-frontend.html
    ├── ... (50 en total)
```

---

## 🚀 Despliegue — Paso a paso

### Opción 1: GitHub Pages (GRATIS — Recomendado)

1. Crea una cuenta en [github.com](https://github.com) si no tienes
2. Haz clic en **"New repository"**
3. Nombre del repositorio: `frankambrosio` (o tu usuario de GitHub)
4. Marca como **Public**
5. Sube los archivos arrastrando la carpeta `frank_web_v2/`
   - O usa VS Code con la extensión GitHub
6. Ve a **Settings → Pages → Source: main → / (root)**
7. Tu sitio estará en: `https://TU-USUARIO.github.io/frankambrosio`

### Opción 2: Netlify (GRATIS — Más fácil)

1. Ve a [netlify.com](https://netlify.com) y crea cuenta
2. Arrastra la carpeta `frank_web_v2/` al área de deploy
3. ¡Listo! Te da una URL automática
4. Puedes personalizar el dominio gratis

### Opción 3: Vercel (GRATIS)

1. Ve a [vercel.com](https://vercel.com)
2. Importa desde GitHub o sube la carpeta
3. Deploy automático

---

## 💻 Abrir en VS Code

```bash
# 1. Abre VS Code
# 2. Arrastra la carpeta frank_web_v2/ al editor
# 3. Instala la extensión "Live Server" de Ritwick Dey
# 4. Click derecho en index.html → "Open with Live Server"
# 5. Se abrirá automáticamente en tu navegador
```

### Extensiones recomendadas para VS Code:
- **Live Server** — ver cambios en tiempo real
- **Prettier** — formatear código
- **Auto Rename Tag** — renombrar etiquetas HTML automáticamente

---

## 📌 Características del sitio

### index.html — Landing Page
- ✅ Foto de perfil **antes del nombre** (clic para subir imagen)
- ✅ Estadísticas animadas (años, certificados, proyectos)
- ✅ Sección "Sobre mí" y habilidades
- ✅ Contacto con redes sociales
- ✅ Responsive (móvil y escritorio)

### cv.html — Curriculum Vitae
- ✅ Foto mediana **antes del nombre** con opción de subir
- ✅ Experiencia Profesional con **timeline corregido** (bien distribuido)
- ✅ Información de contacto completa
- ✅ Sidebar con habilidades, tecnologías, idiomas
- ✅ Formación académica
- ✅ Publicaciones científicas
- ✅ Sección de certificados con botón a página dedicada

### certificados.html — Galería de Certificados *(NUEVA)*
- ✅ **Página dedicada** para todos los 50 certificados
- ✅ Filtros por categoría (AWS, GCP, Azure, Cisco, etc.)
- ✅ Cards con estado (Válido / Permanente / Oficial / Premio)
- ✅ Enlace a cada certificado individual
- ✅ Diseño profesional y ordenado

---

## 🖼️ Agregar tu foto

1. Abre `index.html` en el navegador
2. Haz clic en el círculo con el icono de persona (arriba del nombre)
3. Selecciona tu foto desde tu computadora
4. La foto se guardará automáticamente para esa sesión

**Para hacerlo permanente:**
- Agrega tu foto como `foto.jpg` en la carpeta `frank_web_v2/`
- En `index.html` y `cv.html` reemplaza la línea:
  ```html
  <img id="heroProfilePhoto" src="#" ...>
  ```
  por:
  ```html
  <img id="heroProfilePhoto" src="foto.jpg" ...>
  ```

---

*Desarrollado para Frank Niler Ambrosio Sanchez · Ing. de Sistemas UNHEVAL · Huánuco, Perú*
