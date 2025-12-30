/**
 * Clases para Taxis Urbanos
 */

// --- Definición de Clases ---

class Taxi {
    constructor(matricula, conductor) {
        this.matricula = matricula;
        this.conductor = conductor;
        this.tipoVehiculo = "Genérico";
    }

    obtenerDetalles() {
        return {
            "Matrícula": this.matricula,
            "Conductor": this.conductor
        };
    }
}

class TaxiTradicional extends Taxi {
    constructor(matricula, conductor) {
        super(matricula, conductor);
        this.tipoVehiculo = "Taxi Tradicional";
        this.techo = "Amarillo";
        this.licenciaRequerida = "Clase A1";
    }

    obtenerDetalles() {
        let detalles = super.obtenerDetalles();
        detalles["Techo"] = this.techo;
        detalles["Licencia"] = this.licenciaRequerida;
        return detalles;
    }
}

class TaxiParticular extends Taxi {
    constructor(matricula, conductor) {
        super(matricula, conductor);
        this.tipoVehiculo = "Taxi Particular";
        this.licenciaRequerida = "Clase B";
    }

    obtenerDetalles() {
        let detalles = super.obtenerDetalles();
        detalles["Licencia"] = this.licenciaRequerida;
        return detalles;
    }
}

class TaxiExpress extends TaxiParticular {
    constructor(matricula, conductor) {
        super(matricula, conductor);
        this.tipoVehiculo = "Taxi Express";
        this.categoria = "Estándar";
    }

    obtenerDetalles() {
        let detalles = super.obtenerDetalles();
        detalles["Categoría"] = this.categoria;
        return detalles;
    }
}

class TaxiPremium extends TaxiParticular {
    constructor(matricula, conductor) {
        super(matricula, conductor);
        this.tipoVehiculo = "Taxi Premium";
        this.categoria = "Alta Gama";
    }

    obtenerDetalles() {
        let detalles = super.obtenerDetalles();
        detalles["Categoría"] = this.categoria;
        detalles["Servicios"] = this.servicios;
        return detalles;
    }
}

class TaxiCargo extends Taxi {
    constructor(matricula, conductor, capacidadCargaKg) {
        super(matricula, conductor);
        this.tipoVehiculo = "Taxi Cargo";
        this.capacidadCarga = capacidadCargaKg + " kg";
        this.uso = "Transporte de Carga";
    }

    obtenerDetalles() {
        let detalles = super.obtenerDetalles();
        detalles["Capacidad"] = this.capacidadCarga;
        detalles["Uso"] = this.uso;
        return detalles;
    }
}

// --- Creación de taxis ---

const taxiTradicional = new TaxiTradicional("TX-1001", "Michel Reyes");
const taxiExpress = new TaxiExpress("EX-2001", "María Toledo");
const taxiPremium = new TaxiPremium("PR-3001", "Camilo Sepulveda");
const taxiCargo = new TaxiCargo("CG-4001", "Carlos Ruiz", 500);

// --- Mostrar taxis ---

function mostrarTaxis() {
    const contenedor = document.getElementById("app");

    let htmlContent = "";

    // Mostramos manualmente cada sección para mantener el orden visual deseado

    // Taxis Tradicionales
    htmlContent += '<h2 class="section-method">Taxis Tradicionales</h2>';
    htmlContent += '<div class="cards-container">';
    htmlContent += crearHtmlTarjeta(taxiTradicional, "🚕");
    htmlContent += '</div>';

    // Taxis Particulares
    htmlContent += '<h2 class="section-method">Taxis Particulares</h2>';
    htmlContent += '<h3>> Express</h3>';
    htmlContent += '<div class="cards-container">';
    htmlContent += crearHtmlTarjeta(taxiExpress, "🚗");
    htmlContent += '</div>';

    htmlContent += '<h3>> Premium</h3>';
    htmlContent += '<div class="cards-container">';
    htmlContent += crearHtmlTarjeta(taxiPremium, "💎");
    htmlContent += '</div>';

    // Taxi Cargo
    htmlContent += '<h2 class="section-method">Taxis de Carga</h2>';
    htmlContent += '<div class="cards-container">';
    htmlContent += crearHtmlTarjeta(taxiCargo, "🚛");
    htmlContent += '</div>';

    // Inserción directa en el DOM
    contenedor.innerHTML = htmlContent;
}

function crearHtmlTarjeta(taxi, icono) {
    let detalles = taxi.obtenerDetalles();
    let filasHtml = "";

    // Iteración simple sobre las claves del objeto
    for (let key in detalles) {
        filasHtml += `
            <div class="prop-row">
                <span class="prop-key">${key}:</span>
                <span class="prop-value">${detalles[key]}</span>
            </div>
        `;
    }

    return `
        <div class="card">
            <h3>${icono} ${taxi.tipoVehiculo}</h3>
            <div>${filasHtml}</div>
        </div>
    `;
}

// Ejecutar
mostrarTaxis();
