# Admin Panel Bootstrap SASS

Plantilla de admin panel elegante y simple con Bootstrap y SASS.

## Características

- ✅ Diseño moderno y responsive
- ✅ Bootstrap 5 personalizado con SASS
- ✅ Sidebar colapsable
- ✅ Dashboard con gráficos (Chart.js)
- ✅ Tablas de datos con búsqueda
- ✅ Formularios completos
- ✅ Página de login
- ✅ Mínimas dependencias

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
├── css/
│   └── main.css          # CSS compilado (generado)
├── scss/
│   ├── main.scss         # Archivo principal SASS
│   ├── _variables.scss   # Variables personalizadas de Bootstrap
│   └── _custom.scss      # Estilos personalizados del admin panel
├── js/
│   ├── main.js          # Funcionalidad básica
│   └── charts.js        # Inicialización de gráficos
├── index.html           # Dashboard principal
├── login.html           # Página de login
├── tables.html          # Tablas de datos
├── forms.html           # Formularios
├── charts.html          # Gráficos
└── package.json         # Dependencias
```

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

1. Abre `index.html` en tu navegador
2. O usa un servidor local:
   - Con PHP: `php -S localhost:8000`
   - Con Python: `python -m http.server 8000`
   - Con Node.js: `npx http-server`

## Dependencias

- **Bootstrap 5.3.0** - Framework CSS
- **SASS 1.69.0** - Preprocesador CSS
- **Chart.js 4.4.0** - Librería de gráficos

## Licencia

MIT






