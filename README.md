# Portafolio Profesional PWA

Portafolio profesional tipo Progressive Web App (PWA) para Ingeniero en Sistemas.

## 🚀 Tecnologías

- **React 18** + **Vite 5**
- **PWA** (vite-plugin-pwa)
- CSS moderno con variables
- Animaciones con Intersection Observer

## 📁 Estructura

```
portafolio-pwa/
├── public/
│   ├── favicon.svg
│   └── icons/
├── src/
│   ├── components/
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Projects.jsx
│   │   ├── Infrastructure.jsx
│   │   ├── Skills.jsx
│   │   ├── Contact.jsx
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   ├── styles/
│   │   └── main.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## 🛠️ Desarrollo

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Build para producción
npm run build

# Vista previa del build
npm run preview
```

## 📦 Despliegue

### Netlify
1. Hacer `npm run build`
2. Arrastrar la carpeta `dist` a Netlify

### Vercel
```bash
npm i -g vercel
vercel
```

### GitHub Pages
1. Subir el contenido de `dist` al repositorio
2. Configurar GitHub Pages desde Settings

### Apache/Nginx
1. Hacer `npm run build`
2. Copiar contenido de `dist` a la carpeta pública del servidor

## ✨ Características

- ✅ Responsive design (mobile-first)
- ✅ Dark/Light mode
- ✅ Animaciones suaves al scroll
- ✅ Navegación SPA
- ✅ PWA instalable
- ✅ Service Worker para offline
- ✅ Código modular y limpio

## 📝 Personalización

Editar los archivos de componentes para cambiar:
- Información personal (Hero.jsx, Contact.jsx)
- Proyectos (Projects.jsx)
- Sistemas de infraestructura (Infrastructure.jsx)
- Habilidades (Skills.jsx)

## 🎨 Agregar Iconos PWA

Para iconos proper:
1. Crear `icon-192.png` y `icon-512.png`
2. Guardar en `public/icons/`
3. Usar https://realfavicongenerator.net

---

**Listo para producción** 🚀