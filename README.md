# BAdmin - Admin Panel Bootstrap

Plantilla de admin panel elegante y simple con Bootstrap 4 y Bootstrap 5, personalizada con SASS.

## Características

- ✅ Diseño moderno y responsive
- ✅ **Dos versiones disponibles**: Bootstrap 4 y Bootstrap 5
- ✅ Selector de versiones integrado
- ✅ Sidebar colapsable
- ✅ Dashboard con gráficos (Chart.js)
- ✅ Tablas de datos con búsqueda
- ✅ Formularios completos
- ✅ Página de login
- ✅ Mínimas dependencias
- ✅ **Compatible con GitHub Pages**

## Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Compilar SASS a CSS:
```bash
npm run sass
```

O en modo watch (compila automáticamente al guardar cambios):
```bash
npm run sass:watch
```

## Estructura del Proyecto

```
badmin/
├── index.html           # Página de selección de versiones (raíz)
├── bs4/                 # Versión Bootstrap 4
│   ├── css/
│   │   └── main.css     # CSS compilado
│   ├── js/
│   │   ├── main.js      # Funcionalidad básica
│   │   └── charts.js    # Inicialización de gráficos
│   ├── scss/            # Archivos fuente SASS
│   ├── index.html       # Dashboard principal
│   └── ...              # Otras páginas
├── bs5/                 # Versión Bootstrap 5 (por defecto)
│   ├── css/
│   │   └── main.css     # CSS compilado
│   ├── js/
│   │   ├── main.js      # Funcionalidad básica
│   │   └── charts.js    # Inicialización de gráficos
│   ├── scss/            # Archivos fuente SASS
│   ├── index.html       # Dashboard principal
│   └── ...              # Otras páginas
└── package.json         # Dependencias
```

## Selección de Versiones

El proyecto incluye dos versiones completas de Bootstrap:

- **Bootstrap 5** (recomendado) - Versión moderna con las últimas características
- **Bootstrap 4** (legacy) - Versión estable con amplio soporte

### Cómo cambiar entre versiones

1. **Página principal**: Al acceder al sitio, verás una página de selección donde puedes elegir entre Bootstrap 4 y Bootstrap 5.

2. **Desde el admin panel**: Una vez dentro del panel, puedes cambiar de versión usando el selector en el header (ícono de código). La preferencia se guarda automáticamente para futuras visitas.

## Personalización

### Variables SASS

Edita `scss/_variables.scss` para personalizar:
- Colores del tema
- Tipografía
- Espaciados
- Bordes y sombras
- Dimensiones del sidebar y header

### Estilos Personalizados

Edita `scss/_custom.scss` para agregar estilos específicos del admin panel.

## Uso

### Desarrollo Local

1. Instalar dependencias:
```bash
npm install
```

2. Compilar SASS:
```bash
npm run build:all
```

3. Abre `index.html` en tu navegador o usa un servidor local:
   - Con PHP: `php -S localhost:8000`
   - Con Python: `python -m http.server 8000`
   - Con Node.js: `npx http-server`

### Publicar en GitHub Pages

1. **Hacer push del proyecto a GitHub**:
```bash
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git
git push -u origin main
```

2. **Habilitar GitHub Pages**:
   - Ve a Settings > Pages en tu repositorio de GitHub
   - En "Source", selecciona "Deploy from a branch"
   - Selecciona la rama `main` (o `master`)
   - Selecciona la carpeta `/ (root)`
   - Haz clic en "Save"

3. **Acceder al sitio**:
   - Tu sitio estará disponible en: `https://TU_USUARIO.github.io/TU_REPOSITORIO/`
   - La página principal mostrará el selector de versiones
   - Bootstrap 5 es la versión por defecto

**Nota**: El archivo `.nojekyll` está incluido para que GitHub Pages sirva correctamente todos los archivos, incluyendo aquellos que comienzan con guión bajo (`_`).

## Dependencias

- **Bootstrap 5.3.0** - Framework CSS (versión bs5)
- **Bootstrap 4.6.2** - Framework CSS (versión bs4)
- **SASS 1.69.0** - Preprocesador CSS
- **Chart.js 4.4.0** - Librería de gráficos
- **jQuery 3.6.0** - Librería JavaScript (solo en bs4)

## Scripts Disponibles

- `npm run sass:bs4` - Compilar SASS de Bootstrap 4
- `npm run sass:bs5` - Compilar SASS de Bootstrap 5
- `npm run build:bs4` - Construir archivos HTML de Bootstrap 4
- `npm run build:bs5` - Construir archivos HTML de Bootstrap 5
- `npm run build:all` - Compilar y construir ambas versiones

## Licencia

MIT






