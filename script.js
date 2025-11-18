// Objeto para almacenar los precios de los boletos por categoría.
// Esto facilita el acceso a los precios y hace el código más legible.
const prices = {
    vip: 50.00,
    butacas: 30.00,
    generales: 15.00
};

// Objeto para almacenar el estado de las ventas.
// Usar un objeto agrupa todas las variables relacionadas, haciendo el código más organizado.
let salesData = {
    totalTickets: 0,
    totalDollars: 0,
    vipTickets: 0,
    vipDollars: 0,
    butacasTickets: 0,
    butacasDollars: 0,
    generalesTickets: 0,
    generalesDollars: 0,
    sales: [] // Array para guardar cada venta individual
};

/**
 * Valida los datos del formulario antes de procesar la venta.
 * @param {string} name - Nombre del cliente.
 * @param {string} category - Categoría del boleto seleccionada.
 * @param {number} quantity - Cantidad de boletos.
 * @returns {boolean} - Devuelve true si el formulario es válido, de lo contrario false.
 */
function validateForm(name, category, quantity) {
    if (!name.trim()) {
        alert('Por favor, ingrese el nombre del cliente.');
        return false;
    }
    if (!category) {
        alert('Por favor, seleccione una categoría.');
        return false;
    }
    if (quantity <= 0 || !Number.isInteger(quantity)) {
        alert('Por favor, ingrese una cantidad válida de boletos (número entero positivo).');
        return false;
    }
    return true;
}

/**
 * Procesa una nueva venta, actualiza los totales y la agrega a la lista de ventas.
 * @param {string} name - Nombre del cliente.
 * @param {string} category - Categoría del boleto.
 * @param {number} quantity - Cantidad de boletos.
 */
function addSale(name, category, quantity) {
    const price = prices[category];
    const saleAmount = price * quantity;

    // Actualizar totales generales
    salesData.totalTickets += quantity;
    salesData.totalDollars += saleAmount;

    // Actualizar totales por categoría usando una sintaxis más dinámica
    salesData[`${category}Tickets`] += quantity;
    salesData[`${category}Dollars`] += saleAmount;

    // Agregar la venta al historial
    salesData.sales.push({
        name: name,
        category: category,
        quantity: quantity,
        amount: saleAmount
    });

    // Actualizar la interfaz de usuario para reflejar los nuevos datos
    updateDisplay();
}

/**
 * Actualiza todos los elementos del DOM que muestran los resultados de las ventas.
 */
function updateDisplay() {
    // Actualizar los contadores totales
    document.getElementById('totalTickets').textContent = salesData.totalTickets;
    document.getElementById('totalDollars').textContent = `$${salesData.totalDollars.toFixed(2)}`;
    
    // Actualizar contadores por categoría
    document.getElementById('vipCount').textContent = `${salesData.vipTickets} boletos - $${salesData.vipDollars.toFixed(2)}`;
    document.getElementById('butacasCount').textContent = `${salesData.butacasTickets} boletos - $${salesData.butacasDollars.toFixed(2)}`;
    document.getElementById('generalesCount').textContent = `${salesData.generalesTickets} boletos - $${salesData.generalesDollars.toFixed(2)}`;

    // Actualizar la lista visual de ventas
    const salesList = document.getElementById('salesList');
    salesList.innerHTML = ''; // Limpiar la lista antes de volver a dibujarla
    salesData.sales.forEach(sale => {
        const saleItem = document.createElement('div');
        saleItem.className = 'sale-item';
        // Capitalizar la primera letra de la categoría para una mejor presentación
        const categoryName = sale.category.charAt(0).toUpperCase() + sale.category.slice(1);
        saleItem.innerHTML = `
            <span>${sale.name} - ${categoryName} - ${sale.quantity} boletos</span>
            <span>$${sale.amount.toFixed(2)}</span>
        `;
        salesList.appendChild(saleItem);
    });
}

// --- Event Listeners ---

// Espera a que el contenido del DOM esté completamente cargado para agregar los listeners
document.addEventListener('DOMContentLoaded', () => {
    // --- Lógica de Navegación ---
    const screens = document.querySelectorAll('.screen');
    const navButtons = document.querySelectorAll('nav button');

    /**
     * Muestra la pantalla solicitada y oculta las demás.
     * @param {string} screenId - El ID de la pantalla a mostrar (ej. 'screen-register').
     */
    function showScreen(screenId) {
        // Ocultar todas las pantallas
        screens.forEach(screen => {
            screen.classList.add('hidden');
        });

        // Quitar clase 'active' de todos los botones de navegación
        navButtons.forEach(button => {
            button.classList.remove('active');
        });

        // Mostrar la pantalla correcta
        const activeScreen = document.getElementById(screenId);
        if (activeScreen) {
            activeScreen.classList.remove('hidden');
        }

        // Marcar el botón de navegación correspondiente como activo
        const activeButton = document.getElementById(`nav-${screenId.split('-')[1]}`);
        if (activeButton) {
            activeButton.classList.add('active');
        }
    }

    document.getElementById('nav-register').addEventListener('click', () => showScreen('screen-register'));
    document.getElementById('nav-summary').addEventListener('click', () => showScreen('screen-summary'));
    document.getElementById('nav-list').addEventListener('click', () => showScreen('screen-list'));

    // Listener para el envío del formulario
    document.getElementById('salesForm').addEventListener('submit', function(event) {
        event.preventDefault(); // Evita que la página se recargue al enviar el formulario

        // Obtener valores del formulario
        const name = document.getElementById('customerName').value;
        const category = document.getElementById('category').value;
        const quantity = parseInt(document.getElementById('quantity').value, 10);

        if (validateForm(name, category, quantity)) {
            addSale(name, category, quantity);
            this.reset(); // Limpiar los campos del formulario después de una venta exitosa
        }
    });

    // Inicializar la pantalla con los valores por defecto (cero) y mostrar la primera vista
    updateDisplay();
    showScreen('screen-register'); // Mostrar la pantalla de registro por defecto
});