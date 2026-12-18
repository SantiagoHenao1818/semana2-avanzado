import { Cola } from "./Cola.js";

export class Recepcion {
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

    llamarSiguiente() {
        if (!this.urgencias.estaVacia()) {
            return this.urgencias.desencolar();
        }

        return this.generales.desencolar();
    }
}
