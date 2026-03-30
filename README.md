# Mini Conquer Blocks - Academia de Tecnologías Emergentes

Sitio web completo para una academia de tecnología, desarrollado como proyecto final del módulo de CSS Avanzado. El sitio consta de 12 páginas interconectadas, con diseño responsive mobile-first y menú hamburguesa funcional.

## 🚀 Demo

🔗 [Ver proyecto en vivo](https://jaterli.github.io/CSS-entregable-5/)

## 📋 Características

- **12 páginas interconectadas**: Home, Quiénes somos, Cursos (con detalle), Blog (con noticias), Registro, Login, Contacto y Aviso Legal
- **Mobile First**: Diseño responsive con breakpoints para móvil, tablet y desktop
- **Menú hamburguesa**: Funcional en todas las páginas, con animación y gestión de scroll
- **Imágenes responsive**: Logo con `srcset` y `sizes` para diferentes resoluciones
- **Formularios completos**:
  - Registro con 8 campos (nombre, fecha, email, dirección, web, foto, biografía)
  - Login con email y contraseña
  - Contacto con mapa de Google Maps integrado
- **Blog**: Listado de noticias con páginas de detalle
- **Catálogo de cursos**: Grid de cursos con páginas de detalle
- **Efectos hover**: En botones, tarjetas y enlaces
- **SEO básico**: Titles y meta descriptions únicos por página

## 🛠️ Tecnologías utilizadas

- **HTML5**: Estructura semántica, atributos ARIA para accesibilidad
- **CSS3**: CSS Grid, Flexbox, transiciones, `object-fit`
- **SASS/SCSS**: Arquitectura modular con partials, variables, mixins
- **JavaScript (Vanilla)**: Menú hamburguesa con toggle y gestión de scroll

## 📁 Estructura del proyecto

```
proyecto-academia/
│
├── index.html                 # Página principal
├── quienes-somos.html         # Información institucional
├── cursos.html                # Listado de cursos
├── curso-detalle.html         # Detalle de curso (Full-stack)
├── blog.html                  # Listado de noticias
├── noticia-detalle.html       # Detalle de noticia
├── registro.html              # Formulario de registro
├── login.html                 # Formulario de login
├── contacto.html              # Contacto con mapa
├── aviso-legal.html           # Aviso legal
│
├── assets/                    # Imágenes y recursos
│
├── scss/                      # Archivos SASS
│   ├── _variables.scss        # Variables globales
│   ├── _header.scss           # Header y menú hamburguesa
│   ├── _footer.scss           # Footer
│   ├── _home.scss             # Estilos de página principal
│   ├── _quienes-somos.scss    # Estilos de Quiénes somos
│   ├── _cursos.scss           # Estilos de cursos y detalle
│   ├── _blog.scss             # Estilos de blog y noticias
│   ├── _forms.scss            # Estilos de formularios
│   ├── _contacto.scss         # Estilos de contacto
│   ├── _responsive.scss       # Utilidades responsive
│   └── main.scss              # Archivo principal
│
├── js/
│   └── main.js                # JavaScript del menú hamburguesa
│
└── css/                       # CSS compilado (generado por SASS)
```

## 🎨 Inspiración

Este proyecto está inspirado en **Conquer Blocks**, la academia donde curso el máster. De su web he tomado algunos recursos como textos e imágenes para dar coherencia al proyecto.

## 📱 Responsive

| Breakpoint | Dispositivo | Grid de cursos |
|------------|-------------|----------------|
| < 768px | Móvil | 1 columna |
| 768px - 1024px | Tablet | 2 columnas |
| > 1024px | Desktop | 2 columnas |

## 🔧 Instalación y uso

1. Clona el repositorio:
```bash
git clone https://github.com/tusuario/CSS-entregable-5.git
```

2. Compila los archivos SASS (si es necesario):
```bash
sass scss/main.scss css/main.css --watch
```

3. Abre `index.html` en tu navegador.

## 📄 Licencia

Este proyecto es un ejercicio académico y no tiene fines comerciales.

## 👤 Autor

- **Jaterli** - [GitHub](https://github.com/jaterli)

---

*Proyecto desarrollado como parte del Máster en Desarrollo Web Full Stack.*
```