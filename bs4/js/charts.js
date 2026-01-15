// Inicialización de gráficos con Chart.js

document.addEventListener('DOMContentLoaded', function() {
    // Colores del tema
    const colors = {
        primary: '#6366f1',
        secondary: '#8b5cf6',
        success: '#10b981',
        info: '#06b6d4',
        warning: '#f59e0b',
        danger: '#ef4444',
        light: '#f8fafc',
        dark: '#1e293b'
    };

    // Gráfico de línea - Ventas Mensuales (Dashboard)
    const salesChartCtx = document.getElementById('salesChart');
    if (salesChartCtx) {
        new Chart(salesChartCtx, {
            type: 'line',
            data: {
                labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
                datasets: [{
                    label: 'Ventas',
                    data: [12000, 19000, 15000, 25000, 22000, 30000, 28000, 32000, 29000, 35000, 33000, 40000],
                    borderColor: colors.primary,
                    backgroundColor: colors.primary + '20',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: '#f1f5f9'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }

    // Gráfico de dona - Distribución de Ventas (Dashboard)
    const distributionChartCtx = document.getElementById('distributionChart');
    if (distributionChartCtx) {
        new Chart(distributionChartCtx, {
            type: 'doughnut',
            data: {
                labels: ['Productos', 'Servicios', 'Suscripciones', 'Otros'],
                datasets: [{
                    data: [35, 25, 30, 10],
                    backgroundColor: [
                        colors.primary,
                        colors.success,
                        colors.warning,
                        colors.info
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    // Gráfico de línea - Ventas por Mes (Charts page)
    const lineChartCtx = document.getElementById('lineChart');
    if (lineChartCtx) {
        new Chart(lineChartCtx, {
            type: 'line',
            data: {
                labels: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio'],
                datasets: [{
                    label: 'Ventas 2024',
                    data: [45000, 52000, 48000, 61000, 55000, 67000],
                    borderColor: colors.primary,
                    backgroundColor: colors.primary + '20',
                    tension: 0.4,
                    fill: true
                }, {
                    label: 'Ventas 2023',
                    data: [38000, 42000, 40000, 48000, 45000, 52000],
                    borderColor: colors.secondary,
                    backgroundColor: colors.secondary + '20',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'top'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: '#f1f5f9'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }

    // Gráfico de barras - Comparación de Ventas
    const barChartCtx = document.getElementById('barChart');
    if (barChartCtx) {
        new Chart(barChartCtx, {
            type: 'bar',
            data: {
                labels: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'],
                datasets: [{
                    label: 'Esta Semana',
                    data: [1200, 1900, 1500, 2500, 2200, 3000, 2800],
                    backgroundColor: colors.primary
                }, {
                    label: 'Semana Anterior',
                    data: [1000, 1700, 1300, 2300, 2000, 2800, 2600],
                    backgroundColor: colors.secondary
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'top'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: '#f1f5f9'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }

    // Gráfico de dona - Distribución por Categoría
    const doughnutChartCtx = document.getElementById('doughnutChart');
    if (doughnutChartCtx) {
        new Chart(doughnutChartCtx, {
            type: 'doughnut',
            data: {
                labels: ['Electrónica', 'Ropa', 'Hogar', 'Deportes', 'Libros'],
                datasets: [{
                    data: [30, 25, 20, 15, 10],
                    backgroundColor: [
                        colors.primary,
                        colors.success,
                        colors.warning,
                        colors.info,
                        colors.secondary
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    // Gráfico de área - Crecimiento de Usuarios
    const areaChartCtx = document.getElementById('areaChart');
    if (areaChartCtx) {
        new Chart(areaChartCtx, {
            type: 'line',
            data: {
                labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'],
                datasets: [{
                    label: 'Usuarios Nuevos',
                    data: [120, 190, 150, 250, 220, 300],
                    borderColor: colors.success,
                    backgroundColor: colors.success + '40',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: '#f1f5f9'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }

    // Gráfico polar - Distribución de Tráfico
    const polarChartCtx = document.getElementById('polarChart');
    if (polarChartCtx) {
        new Chart(polarChartCtx, {
            type: 'polarArea',
            data: {
                labels: ['Directo', 'Búsqueda', 'Social', 'Email', 'Referidos'],
                datasets: [{
                    data: [35, 25, 20, 15, 5],
                    backgroundColor: [
                        colors.primary,
                        colors.success,
                        colors.warning,
                        colors.info,
                        colors.secondary
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }
});






