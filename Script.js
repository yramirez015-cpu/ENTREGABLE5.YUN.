// DATOS DEL MENÚ
const menuItems = [
    { 
        id: 1, 
        name: "Crazy Donas", 
        category: "entradas", 
        price: "$80", 
        image: "img/minidonas.jpg",
        description: "Donas decoradas con helado, frutas frescas como fresas, plátano y moras, además de coco rallado." 
    },
    { 
        id: 2, 
        name: "Hot Cakes", 
        category: "Desayunos", 
        price: "$60", 
        image: "img/hotcakes2.jpg.",
        description: "Torre de hot cakes esponjosos bañados en caramelo y decorados con fresas frescas, acompañados de crema batida."  
    },
    { 
        id: 3, name: "Revanada de Pastel",   
        category: "Por piezas", 
        price: "$40", 
        image: "img/rebanada de pastel.jpg",
        description: "Pastel con cobertura roja tipo mermelada, acompañado de frambuesas y moras azules frescas." 
    },
    // Agrega más platos aquí...
];

// FILTRADO DEL MENÚ
function displayMenuItems(category = 'all') {
    const menuContainer = document.querySelector('.menu-items');
    
    // Limpiar el contenedor
    menuContainer.innerHTML = '';
    
    // Filtrar elementos según la categoría
    const filteredItems = category === 'all' 
        ? menuItems 
        : menuItems.filter(item => item.category === category);
    
    // Mostrar mensaje si no hay elementos
    if (filteredItems.length === 0) {
        menuContainer.innerHTML = `
            <div class="no-items-message">
                <p>No hay elementos en esta categoría.</p>
            </div>
        `;
        return;
    }
    
    // Generar HTML para cada elemento del menú
    filteredItems.forEach(item => {
        const menuItem = document.createElement('div');
        menuItem.classList.add('menu-item');
        menuItem.dataset.category = item.category;
        
        menuItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="menu-item-content">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <span>${item.price}</span>
            </div>
        `;
        
        menuContainer.appendChild(menuItem);
    });
}

// Función para manejar los botones de filtrado
function setupFilterButtons() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remover clase active de todos los botones
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Agregar clase active al botón clickeado
            button.classList.add('active');
            
            // Obtener la categoría del botón
            const category = button.dataset.category;
            
            // Mostrar los elementos de la categoría seleccionada
            displayMenuItems(category);
        });
    });
}

// INICIALIZACIÓN
document.addEventListener('DOMContentLoaded', () => {
    displayMenuItems(); // Carga todos los elementos al inicio
    setupFilterButtons(); // Configura los eventos de los botones de filtrado
});