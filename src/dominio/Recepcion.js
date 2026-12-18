const { Cola } = require("../estructuras/Cola.js");

class Recepcion {
    constructor() {
        this.urgencias = new Cola();
        this.generales = new Cola();
    }

    registrarLlegada(turno) {
        if (turno.tipo === "Urgencia") {
            this.urgencias.encolar(turno);
        } else if (turno.tipo === "General") {
            this.generales.encolar(turno);
        } else {
            throw new Error(`Tipo de turno desconocido: ${turno.tipo}`);
        }
    }

    estaVacia() {
        return this.urgencias.estaVacia() && this.generales.estaVacia();
    }

    llamarSiguiente() {
        if (!this.urgencias.estaVacia()) {
            return this.urgencias.desencolar();
        }

        if (this.generales.estaVacia()) {
            console.log("La sala está vacía; no hay turnos para llamar.");
            return null;
        }

        return this.generales.desencolar();
    }
}

module.exports = { Recepcion };
