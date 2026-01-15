const fs = require('fs');
const path = require('path');

// Configuración
const config = {
    componentsDir: './bs4/components',
    pagesDir: './bs4/pages',
    layoutsDir: './bs4/layouts',
    outputDir: './bs4/',
    templates: [
        {
            name: 'index.html',
            layout: 'base.html',
            page: 'dashboard.html',
            title: 'Dashboard',
            scripts: '<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"></script>\n    <script src="js/charts.js"></script>'
        },
        {
            name: 'index-top-nav.html',
            layout: 'top-nav.html',
            page: 'dashboard.html',
            title: 'Dashboard',
            scripts: '<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"></script>\n    <script src="js/charts.js"></script>'
        },
        {
            name: 'index-top-sidebar.html',
            layout: 'top-sidebar.html',
            page: 'dashboard.html',
            title: 'Dashboard',
            scripts: '<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"></script>\n    <script src="js/charts.js"></script>'
        },
        {
            name: 'tables.html',
            layout: 'base.html',
            page: 'tables-content.html',
            title: 'Tables'
        },
        {
            name: 'forms.html',
            layout: 'base.html',
            page: 'forms-content.html',
            title: 'Forms'
        },
        {
            name: 'charts.html',
            layout: 'base.html',
            page: 'charts-content.html',
            title: 'Charts',
            scripts: '<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"></script>\n    <script src="js/charts.js"></script>'
        },
        {
            name: 'profile.html',
            layout: 'base.html',
            page: 'profile.html',
            title: 'Profile'
        },
        {
            name: 'invoice.html',
            layout: 'base.html',
            page: 'invoice.html',
            title: 'Invoice'
        },
        {
            name: 'faq.html',
            layout: 'base.html',
            page: 'faq.html',
            title: 'FAQ'
        },
        {
            name: 'error-404.html',
            layout: 'base.html',
            page: 'error-404.html',
            title: '404 - Page Not Found'
        },
        {
            name: 'error-500.html',
            layout: 'base.html',
            page: 'error-500.html',
            title: '500 - Server Error'
        },
        {
            name: 'blank.html',
            layout: 'base.html',
            page: 'blank.html',
            title: 'Blank Page'
        },
        {
            name: 'starter.html',
            layout: 'base.html',
            page: 'starter.html',
            title: 'Starter Page'
        },
        {
            name: 'login.html',
            layout: 'auth.html',
            page: 'login-centered.html',
            title: 'Login'
        },
        {
            name: 'login-split.html',
            layout: 'auth.html',
            page: 'login-split.html',
            title: 'Login'
        },
        {
            name: 'register.html',
            layout: 'auth.html',
            page: 'register-centered.html',
            title: 'Register'
        },
        {
            name: 'register-split.html',
            layout: 'auth.html',
            page: 'register-split.html',
            title: 'Register'
        },
        {
            name: 'forgot-password.html',
            layout: 'auth.html',
            page: 'forgot-password-centered.html',
            title: 'Forgot Password'
        },
        {
            name: 'forgot-password-split.html',
            layout: 'auth.html',
            page: 'forgot-password-split.html',
            title: 'Forgot Password'
        },
        {
            name: 'chat.html',
            layout: 'base.html',
            page: 'chat.html',
            title: 'Chat'
        },
        {
            name: 'mailbox.html',
            layout: 'base.html',
            page: 'mailbox.html',
            title: 'Mailbox'
        },
        {
            name: 'calendar.html',
            layout: 'base.html',
            page: 'calendar.html',
            title: 'Calendar'
        },
        {
            name: 'ui-elements.html',
            layout: 'base.html',
            page: 'ui-elements.html',
            title: 'UI Elements'
        },
        {
            name: 'kanban.html',
            layout: 'base.html',
            page: 'kanban.html',
            title: 'Kanban Board'
        },
        {
            name: 'landing.html',
            layout: 'landing.html',
            page: 'landing.html',
            title: 'BAdmin - Elegant Admin Panel Template'
        }
    ]
};

// Función para leer archivo
function readFile(filePath) {
    try {
        return fs.readFileSync(filePath, 'utf8');
    } catch (error) {
        console.error(`Error reading file ${filePath}:`, error.message);
        return '';
    }
}

// Función para escribir archivo
function writeFile(filePath, content) {
    try {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`✓ Generated: ${filePath}`);
    } catch (error) {
        console.error(`Error writing file ${filePath}:`, error.message);
    }
}

// Función para procesar template con variables
function processTemplate(template, variables = {}) {
    let result = template;
    
    // Reemplazar variables {{variable}}
    Object.keys(variables).forEach(key => {
        const regex = new RegExp(`\\{\\{${key}\\}\\}`, 'g');
        result = result.replace(regex, variables[key]);
    });
    
    // Reemplazar includes {{> component}}
    const includeRegex = /\{\{>\s*([^}]+)\s*\}\}/g;
    result = result.replace(includeRegex, (match, componentName) => {
        const componentPath = path.join(config.componentsDir, `${componentName.trim()}.html`);
        return readFile(componentPath);
    });
    
    return result;
}

// Función para construir una página
function buildPage(template) {
    console.log(`\nBuilding ${template.name}...`);
    
    // Leer layout
    const layoutPath = path.join(config.layoutsDir, template.layout);
    let layout = readFile(layoutPath);
    
    if (!layout) {
        console.error(`Layout not found: ${layoutPath}`);
        return;
    }
    
    // Leer contenido de la página
    const pagePath = path.join(config.pagesDir, template.page);
    const pageContent = readFile(pagePath);
    
    if (!pageContent) {
        console.error(`Page content not found: ${pagePath}`);
        return;
    }
    
    // Variables para el template
    const variables = {
        title: template.title,
        content: pageContent,
        scripts: template.scripts || ''
    };
    
    // Procesar el layout
    let html = processTemplate(layout, variables);
    
    // Escribir el archivo final
    const outputPath = path.join(config.outputDir, template.name);
    writeFile(outputPath, html);
}

// Función principal
function build() {
    console.log('🚀 Starting build process (Bootstrap 4)...\n');
    
    // Verificar que existan los directorios
    const dirs = [config.componentsDir, config.pagesDir, config.layoutsDir];
    dirs.forEach(dir => {
        if (!fs.existsSync(dir)) {
            console.error(`Directory not found: ${dir}`);
            process.exit(1);
        }
    });
    
    // Construir cada template
    config.templates.forEach(template => {
        buildPage(template);
    });
    
    console.log('\n✅ Build completed!');
}

// Ejecutar build
build();

