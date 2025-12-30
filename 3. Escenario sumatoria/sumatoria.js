// Definimos nuestra clase
class Sumatoria {
    constructor(numeroInicio) {
        this.base = numeroInicio;
        this.total = numeroInicio; // Empezamos con el valor base

        // Mostramos el mensaje inicial en la consola y en la página
        console.log("Base inicial: " + this.base);
        document.getElementById("output").innerHTML = "<p>Instancia creada. Base: " + this.base + "</p>";
    }

    // Método para sumar
    sumar() {
        // Sumamos la base al total que llevamos
        this.total = this.total + this.base;

        // Mostramos el nuevo resultado
        console.log("Nuevo total: " + this.total);

        // Agregamos el texto al HTML sin borrar lo anterior (+=)
        document.getElementById("output").innerHTML += "<p>Sumando... Total acumulado: " + this.total + "</p>";
    }
}

// 1. Generamos un número al azar entre 1 y 10
let numeroAleatorio = Math.floor(Math.random() * 10) + 1;

// 2. Creamos el objeto usando nuestra clase
let miSumatoria = new Sumatoria(numeroAleatorio);

// 3. Esta función la usa el botón del HTML
function ejecutarSuma() {
    miSumatoria.sumar();
}
