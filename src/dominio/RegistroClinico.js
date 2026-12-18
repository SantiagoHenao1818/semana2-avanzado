const { ListaEnlazada } = require("../estructuras/ListaEnlazada.js");

class RegistroClinico {
    constructor() {
        this.historiales = {};
    }

    registrarAtencion(mascota, atencion) {
        if (!this.historiales[mascota]) {
            this.historiales[mascota] = new ListaEnlazada();
        }
        this.historiales[mascota].agregarAlFinal(atencion);
    }

    agregarAtencion(mascota, atencion) {
        this.registrarAtencion(mascota, atencion);
    }

    resumenMascota(mascota) {
        const lista = this.historiales[mascota];
        if (!lista) return { atenciones: 0, costoTotal: 0 };

        let actual = lista.cabeza;
        let atenciones = 0;
        let costoTotal = 0;

        while (actual !== null) {
            atenciones++;
            costoTotal += actual.dato.costo;
            actual = actual.siguiente;
        }

        return { atenciones, costoTotal };
    }

    ultimaVacunacion(mascota) {
        const lista = this.historiales[mascota];
        if (!lista) return null;

        return lista.buscar((atencion) => atencion.motivo.toLowerCase().includes("vacun"));
    }
}

module.exports = { RegistroClinico };