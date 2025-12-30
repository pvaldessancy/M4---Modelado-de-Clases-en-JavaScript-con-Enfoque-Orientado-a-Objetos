// 1. CLASE PADRE
// Representa un producto general
class Producto {
    constructor(nombre, modelo, precio, categoria) {
        this.nombre = nombre;
        this.modelo = modelo;
        this.precio = precio;
        this.categoria = categoria;
    }

    // Método para devolver información
    mostrarInfo() {
        return `Producto: ${this.nombre} | Modelo: ${this.modelo} | Precio: $${this.precio}`;
    }
}

// 2. CLASES HIJAS
// Heredan de Producto y agregan sus propios datos

class Televisor extends Producto {
    constructor(nombre, modelo, precio, pulgadas) {
        // 'super' llama al constructor del padre
        super(nombre, modelo, precio, "Televisores");
        this.pulgadas = pulgadas;
    }

    // Sobrescribimos el método para agregar detalles del TV
    mostrarInfo() {
        // Usamos super.mostrarInfo() para no repetir código
        return `${super.mostrarInfo()} | Pantalla: ${this.pulgadas} pulgadas`;
    }
}

class Audio extends Producto {
    constructor(nombre, modelo, precio, tipo) {
        super(nombre, modelo, precio, "Audio");
        this.tipo = tipo; // Ej: Audífonos, Parlante
    }

    mostrarInfo() {
        return `${super.mostrarInfo()} | Tipo: ${this.tipo}`;
    }
}

class AccesorioJuego extends Producto {
    constructor(nombre, modelo, precio, consola) {
        super(nombre, modelo, precio, "Juegos");
        this.consola = consola; // Ej: PS5
    }

    mostrarInfo() {
        return `${super.mostrarInfo()} | Para: ${this.consola}`;
    }
}

class Camara extends Producto {
    constructor(nombre, modelo, precio, megapixeles) {
        super(nombre, modelo, precio, "Cámaras");
        this.megapixeles = megapixeles;
    }

    mostrarInfo() {
        return `${super.mostrarInfo()} | Resolución: ${this.megapixeles} MP`;
    }
}

class ServicioNube extends Producto {
    constructor(nombre, plan, precio, tiempo) {
        super(nombre, plan, precio, "Servicios Nube");
        this.tiempo = tiempo;
    }

    mostrarInfo() {
        return `${super.mostrarInfo()} | Duración: ${this.tiempo}`;
    }
}

class Almacenamiento extends Producto {
    constructor(nombre, modelo, precio, capacidad) {
        super(nombre, modelo, precio, "Almacenamiento");
        this.capacidad = capacidad;
    }

    mostrarInfo() {
        return `${super.mostrarInfo()} | Capacidad: ${this.capacidad}`;
    }
}

// 3. CREACIÓN DE OBJETOS
// Creamos nuestros productos con datos reales

const tele1 = new Televisor("Sony Bravia XR", "A80L", 1499990, 55);
const audio1 = new Audio("Audífonos Noise Cancelling", "WH-1000XM5", 349990, "Diadema");
const juego1 = new AccesorioJuego("Control DualSense", "CFI-ZCT1W", 69990, "PlayStation 5");
const camara1 = new Camara("Alpha 7 IV", "ILCE-7M4", 2499990, 33);
const servicio1 = new ServicioNube("PlayStation Plus", "Deluxe", 11000, "1 mes");
const cable1 = new Almacenamiento("Tarjeta SD Tough", "SF-G128T", 180000, "128 GB");

// Guardamos todos en una lista (arreglo)
const listaDeProductos = [tele1, audio1, juego1, camara1, servicio1, cable1];

// 4. MOSTRAR EN LA PÁGINA
// Seleccionamos el contenedor del HTML
const contenedor = document.getElementById("catalogo");

// Recorremos la lista y agregamos el contenido al HTML

for (let i = 0; i < listaDeProductos.length; i++) {
    const producto = listaDeProductos[i];

    // Creamos una caja para cada producto
    contenedor.innerHTML += `
        <div class="card">
            <h3>${producto.categoria}</h3>
            <p><strong>${producto.nombre}</strong></p>
            <p>${producto.mostrarInfo()}</p>
        </div>
    `;
}
