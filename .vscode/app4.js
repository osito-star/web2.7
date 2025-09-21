var productos = [
    { nombre: 'camisa', precio: 300 },
    { nombre: 'pantalon', precio: 500 },
    { nombre: 'zapatos', precio: 400 },
    { nombre: 'sombrero', precio: 200 }
];

var carrito = [];

// Función para mostrar el menú de productos
function mostrarMenu() {
    var menu = "Seleccione un producto para agregar al carrito:\n";
    for (var i = 0; i < productos.length; i++) {
        menu += (i + 1) + ". " + productos[i].nombre + " - $" + productos[i].precio + "\n";
    }
    menu += (productos.length + 1) + ". Ver Carrito y Total\n";
    menu += (productos.length + 2) + ". Modificar Carrito\n";
    menu += (productos.length + 3) + ". Menú Administrador\n";
    menu += (productos.length + 4) + ". Salir\n";
    return menu;
}

// Función para agregar un producto al carrito
function agregarAlCarrito(index) {
    var productoSeleccionado = productos[index];
    carrito.push(productoSeleccionado);
    alert('Producto "' + productoSeleccionado.nombre + '" agregado al carrito.');
}

// Función para mostrar el carrito y el total
function mostrarCarritoYTotal() {
    if (carrito.length === 0) {
        alert("El carrito está vacío.");
    } else {
        var mensajeCarrito = "Carrito de compras:\n";
        var total = 0;
        for (var i = 0; i < carrito.length; i++) {
            mensajeCarrito += (i + 1) + ". " + carrito[i].nombre + " - $" + carrito[i].precio + "\n";
            total += carrito[i].precio;
        }
        mensajeCarrito += "\nTotal: $" + total;
        alert(mensajeCarrito);
    }
}

// Función para modificar el carrito (eliminar productos)
function modificarCarrito() {
    if (carrito.length === 0) {
        alert("El carrito está vacío, no hay nada que modificar.");
        return;
    }
    var mensaje = "Carrito actual:\n";
    for (var i = 0; i < carrito.length; i++) {
        mensaje += (i + 1) + ". " + carrito[i].nombre + " - $" + carrito[i].precio + "\n";
    }
    mensaje += "\nIngrese el número del producto que desea eliminar o 0 para cancelar:";
    var opcion = prompt(mensaje);
    opcion = Number(opcion);
    if (isNaN(opcion) || opcion < 0 || opcion > carrito.length) {
        alert("Opción no válida.");
    } else if (opcion === 0) {
        alert("Modificación cancelada.");
    } else {
        var eliminado = carrito.splice(opcion - 1, 1);
        alert('Producto "' + eliminado[0].nombre + '" eliminado del carrito.');
    }
}

// Función para menú administrador
function menuAdministrador() {
    var opcionAdmin;
    do {
        opcionAdmin = prompt(
            "Menú Administrador:\n" +
            "1. Agregar nuevo producto\n" +
            "2. Ver catálogo\n" +
            "3. Salir del menú administrador"
        );
        opcionAdmin = Number(opcionAdmin);
        switch (opcionAdmin) {
            case 1:
                var nombreNuevo = prompt("Ingrese el nombre del nuevo producto:");
                var precioNuevo = prompt("Ingrese el precio del nuevo producto:");
                precioNuevo = Number(precioNuevo);
                if (nombreNuevo && !isNaN(precioNuevo) && precioNuevo > 0) {
                    productos.push({ nombre: nombreNuevo, precio: precioNuevo });
                    alert('Producto "' + nombreNuevo + '" agregado al catálogo.');
                } else {
                    alert("Datos inválidos, no se agregó el producto.");
                }
                break;
            case 2:
                var catalogo = "Catálogo de productos:\n";
                for (var i = 0; i < productos.length; i++) {
                    catalogo += (i + 1) + ". " + productos[i].nombre + " - $" + productos[i].precio + "\n";
                }
                alert(catalogo);
                break;
            case 3:
                alert("Saliendo del menú administrador.");
                break;
            default:
                alert("Opción no válida en menú administrador.");
        }
    } while (opcionAdmin !== 3);
}

// Función principal que contiene el bucle do-while
function iniciarTienda() {
    var opcion;
    do {
        opcion = prompt(mostrarMenu());
        opcion = Number(opcion);

        if (isNaN(opcion) || opcion < 1 || opcion > productos.length + 4) {
            alert("Opción no válida, por favor intenta de nuevo.");
        } else if (opcion >= 1 && opcion <= productos.length) {
            agregarAlCarrito(opcion - 1);
        } else if (opcion === productos.length + 1) {
            mostrarCarritoYTotal();
        } else if (opcion === productos.length + 2) {
            modificarCarrito();
        } else if (opcion === productos.length + 3) {
            menuAdministrador();
        }
    } while (opcion !== productos.length + 4);

    alert("Gracias por visitar la tienda.");
}

// Iniciar la tienda
iniciarTienda();