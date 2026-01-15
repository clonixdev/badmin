// Funcionalidad principal del Admin Panel

document.addEventListener('DOMContentLoaded', function() {
    // Toggle sidebar en móvil
    const sidebarToggle = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', function() {
            sidebar.classList.toggle('show');
        });
    }

    // Collapse/Expand sidebar en desktop
    const sidebarCollapse = document.getElementById('sidebarCollapse');
    
    if (sidebarCollapse) {
        sidebarCollapse.addEventListener('click', function() {
            sidebar.classList.toggle('collapsed');
            
            // Ajustar header, footer y main content
            const header = document.querySelector('.header');
            const footer = document.querySelector('.footer');
            const mainContent = document.querySelector('.main-content');
            
            if (sidebar.classList.contains('collapsed')) {
                if (header) header.style.left = '80px';
                if (footer) footer.style.left = '80px';
                if (mainContent) {
                    mainContent.style.marginLeft = '80px';
                }
            } else {
                if (header) header.style.left = '260px';
                if (footer) footer.style.left = '260px';
                if (mainContent) {
                    mainContent.style.marginLeft = '260px';
                }
            }
        });
    }

    // Cerrar sidebar en móvil al hacer click fuera
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 768) {
            if (sidebar && sidebar.classList.contains('show')) {
                if (!sidebar.contains(e.target) && !sidebarToggle.contains(e.target)) {
                    sidebar.classList.remove('show');
                }
            }
        }
    });

    // Actualizar estado activo de navegación
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.sidebar-nav .nav-link');
    
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath.split('/').pop() || 
            (currentPath.split('/').pop() === '' && link.getAttribute('href') === 'index.html')) {
            link.classList.add('active');
            // Expandir submenu si el link activo está dentro de uno
            const submenu = link.closest('.nav-item')?.querySelector('.nav-submenu');
            if (submenu) {
                submenu.classList.add('show');
                link.closest('.nav-item')?.querySelector('.nav-link.has-submenu')?.classList.add('expanded');
            }
        } else {
            link.classList.remove('active');
        }
    });

    // Manejar submenús multinivel
    const submenuLinks = document.querySelectorAll('.nav-link.has-submenu');
    submenuLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const submenuId = this.getAttribute('data-submenu');
            const submenu = document.getElementById(submenuId);
            
            if (submenu) {
                const isExpanded = this.classList.contains('expanded');
                
                // Cerrar otros submenús del mismo nivel
                const allSubmenus = document.querySelectorAll('.nav-submenu');
                const allSubmenuLinks = document.querySelectorAll('.nav-link.has-submenu');
                
                allSubmenus.forEach(sm => {
                    if (sm !== submenu) {
                        sm.classList.remove('show');
                    }
                });
                
                allSubmenuLinks.forEach(sl => {
                    if (sl !== this) {
                        sl.classList.remove('expanded');
                    }
                });
                
                // Toggle del submenu actual
                if (isExpanded) {
                    this.classList.remove('expanded');
                    submenu.classList.remove('show');
                } else {
                    this.classList.add('expanded');
                    submenu.classList.add('show');
                }
            }
        });
    });

    // Tooltips de Bootstrap (si está disponible)
    if (typeof bootstrap !== 'undefined') {
        const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
        tooltipTriggerList.map(function (tooltipTriggerEl) {
            return new bootstrap.Tooltip(tooltipTriggerEl);
        });
    }

    // Toggle de tema Dark/Light
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        // Cargar tema guardado o usar light por defecto
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        updateThemeIcon(savedTheme);

        themeToggle.addEventListener('click', function() {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeIcon(newTheme);
        });
    }

    function updateThemeIcon(theme) {
        const themeIcon = document.querySelector('#themeToggle i');
        if (themeIcon) {
            if (theme === 'dark') {
                themeIcon.classList.remove('bi-moon');
                themeIcon.classList.add('bi-sun');
            } else {
                themeIcon.classList.remove('bi-sun');
                themeIcon.classList.add('bi-moon');
            }
        }
    }

    // Toggle Fullscreen
    const fullscreenToggle = document.getElementById('fullscreenToggle');
    if (fullscreenToggle) {
        const fullscreenIcon = fullscreenToggle.querySelector('i');
        
        // Verificar si ya está en fullscreen al cargar
        updateFullscreenIcon();

        fullscreenToggle.addEventListener('click', function() {
            if (!document.fullscreenElement) {
                // Entrar a fullscreen
                if (document.documentElement.requestFullscreen) {
                    document.documentElement.requestFullscreen();
                } else if (document.documentElement.webkitRequestFullscreen) {
                    document.documentElement.webkitRequestFullscreen();
                } else if (document.documentElement.msRequestFullscreen) {
                    document.documentElement.msRequestFullscreen();
                }
            } else {
                // Salir de fullscreen
                if (document.exitFullscreen) {
                    document.exitFullscreen();
                } else if (document.webkitExitFullscreen) {
                    document.webkitExitFullscreen();
                } else if (document.msExitFullscreen) {
                    document.msExitFullscreen();
                }
            }
        });

        // Escuchar cambios en el estado de fullscreen
        document.addEventListener('fullscreenchange', updateFullscreenIcon);
        document.addEventListener('webkitfullscreenchange', updateFullscreenIcon);
        document.addEventListener('msfullscreenchange', updateFullscreenIcon);
    }

    function updateFullscreenIcon() {
        const fullscreenIcon = document.querySelector('#fullscreenToggle i');
        if (fullscreenIcon) {
            const isFullscreen = document.fullscreenElement || 
                                document.webkitFullscreenElement || 
                                document.msFullscreenElement;
            
            if (isFullscreen) {
                fullscreenIcon.classList.remove('bi-fullscreen');
                fullscreenIcon.classList.add('bi-fullscreen-exit');
            } else {
                fullscreenIcon.classList.remove('bi-fullscreen-exit');
                fullscreenIcon.classList.add('bi-fullscreen');
            }
        }
    }

    // Layout Switcher
    const layoutDropdowns = document.querySelectorAll('[data-layout]');
    layoutDropdowns.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const layout = this.getAttribute('data-layout');
            localStorage.setItem('layout', layout);
            // Reload page to apply new layout
            window.location.reload();
        });
    });

    // Apply saved layout
    const savedLayout = localStorage.getItem('layout') || 'sidebar';
    document.body.className = `layout-${savedLayout}`;

    // Sidebar collapse for top-sidebar layout
    const sidebarTop = document.getElementById('sidebarTop');
    const sidebarTopCollapse = document.getElementById('sidebarTopCollapse');
    if (sidebarTop && sidebarTopCollapse) {
        sidebarTopCollapse.addEventListener('click', function() {
            sidebarTop.classList.toggle('collapsed');
        });
    }
});

// Función para cambiar entre versiones de Bootstrap
function switchVersion(version) {
    if (version === 'bs4' || version === 'bs5') {
        // Guardar preferencia
        localStorage.setItem('badmin-version', version);
        
        // Obtener la ruta actual
        const currentPath = window.location.pathname;
        const pathParts = currentPath.split('/').filter(part => part);
        
        // Obtener el nombre del archivo actual (última parte del path)
        const currentFile = pathParts[pathParts.length - 1] || 'index.html';
        
        // Determinar la ruta relativa correcta
        // Si estamos en bs4/pages/algo.html, necesitamos ir a ../bs5/pages/algo.html
        let relativePath = '';
        if (pathParts.length > 2 && pathParts[1] === 'bs4') {
            // Estamos dentro de una subcarpeta de bs4
            const subPath = pathParts.slice(2).join('/');
            relativePath = '../bs5/' + subPath;
        } else if (pathParts.length > 2 && pathParts[1] === 'bs5') {
            // Estamos dentro de una subcarpeta de bs5
            const subPath = pathParts.slice(2).join('/');
            relativePath = '../bs4/' + subPath;
        } else {
            // Estamos en la raíz de bs4 o bs5
            relativePath = (version === 'bs4' ? '../bs4/' : '../bs5/') + currentFile;
        }
        
        // Redirigir a la versión correspondiente
        window.location.href = relativePath;
    }
}



