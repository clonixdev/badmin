# Sistema de Build - BAdmin (Estilo Laravel Blade)

Este proyecto utiliza un sistema de build que compila templates (similar a Laravel Blade) en HTML estático, **sin necesidad de servidor**. Los archivos HTML finales se generan mediante un script de Node.js.

## Estructura

```
badmin/
├── components/          # Componentes reutilizables (partials)
│   ├── sidebar.html    # Sidebar del admin panel
│   ├── header.html     # Header con búsqueda y acciones
│   └── footer.html     # Footer
├── pages/              # Contenido de cada página
│   ├── dashboard.html  # Contenido del dashboard
│   ├── tables-content.html  # Contenido de tablas
│   ├── forms-content.html   # Contenido de formularios
│   └── charts-content.html  # Contenido de gráficos
├── layouts/            # Layouts base
│   └── base.html      # Layout principal con placeholders
├── build.js           # Script de build (compila templates)
├── index.html         # Generado automáticamente (NO editar)
├── tables.html        # Generado automáticamente (NO editar)
├── forms.html         # Generado automáticamente (NO editar)
└── charts.html        # Generado automáticamente (NO editar)
```

## Cómo funciona

El sistema usa sintaxis similar a Blade:

- `{{variable}}` - Reemplaza variables
- `{{> component}}` - Incluye componentes (partials)

### Ejemplo de Layout (`layouts/base.html`):

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <title>{{title}} - BAdmin</title>
    <!-- ... -->
</head>
<body>
    {{> sidebar}}
    {{> header}}
    <main class="main-content">
        {{content}}
    </main>
    {{> footer}}
    {{scripts}}
</body>
</html>
```

## Uso

### 1. Compilar todas las páginas

```bash
npm run build
```

Este comando:
- Lee los layouts y componentes
- Combina todo en HTML estático
- Genera los archivos finales (index.html, tables.html, etc.)

### 2. Compilar SASS y HTML juntos

```bash
npm run build:all
```

Compila SASS y luego genera todos los HTML.

### 3. Agregar una nueva página

1. Edita `build.js` y agrega una nueva entrada en `templates`:

```javascript
{
    name: 'nueva-pagina.html',
    layout: 'base.html',
    page: 'nueva-pagina-content.html',
    title: 'Nueva Página',
    scripts: '' // Opcional: scripts adicionales
}
```

2. Crea el contenido en `pages/nueva-pagina-content.html`

3. Ejecuta `npm run build`

## Ventajas

- ✅ **Sin servidor necesario** - HTML estático puro
- ✅ **Sin duplicación de código** - Componentes reutilizables
- ✅ **Fácil mantenimiento** - Cambios en un solo lugar
- ✅ **Similar a Laravel Blade** - Sintaxis familiar
- ✅ **Build rápido** - Genera todos los archivos en segundos

## Flujo de trabajo

1. **Editar componentes** → Modifica `components/sidebar.html`, `header.html`, etc.
2. **Editar contenido** → Modifica `pages/dashboard.html`, etc.
3. **Compilar** → Ejecuta `npm run build`
4. **Probar** → Abre los HTML generados en el navegador

## ⚠️ Importante

**NO edites directamente** los archivos `index.html`, `tables.html`, etc. en la raíz. Estos son generados automáticamente y se sobrescribirán al ejecutar `npm run build`.

Edita solo:
- `components/*.html` - Componentes
- `pages/*.html` - Contenido de páginas
- `layouts/*.html` - Layouts
- `build.js` - Configuración de build

