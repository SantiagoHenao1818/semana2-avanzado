const { Pila } = require("../estructuras/Pila.js");

class Editor {
    constructor(registroClinico) {
        this.registro = registroClinico;
        this.pilaDeshacer = new Pila();
        this.pilaRehacer = new Pila();
    }

    _limpiarRehacer() {
        while (!this.pilaRehacer.estaVacia()) {
            this.pilaRehacer.desapilar();
        }
    }

    agregar(mascota, atencion) {
        this.registro.registrarAtencion(mascota, atencion);
        this.pilaDeshacer.apilar({
            tipo: "AGREGAR",
            mascota,
            atencion
        });
        this._limpiarRehacer();
    }

    eliminar(mascota, condicion) {
        const lista = this.registro.historiales[mascota];
        if (!lista) return null;

        let nodoAnterior = null;
        let actual = lista.cabeza;

        while (actual !== null && !condicion(actual.dato)) {
            nodoAnterior = actual;
            actual = actual.siguiente;
        }

        if (actual === null) return null;

        const datoAnterior = nodoAnterior === null ? null : nodoAnterior.dato;
        const borrado = lista.eliminar((dato) => dato === actual.dato);
        if (borrado === null) return null;

        this.pilaDeshacer.apilar({
            tipo: "ELIMINAR",
            mascota,
            atencion: borrado,
            datoAnterior
        });
        this._limpiarRehacer();
        return borrado;
    }

    deshacer() {
        const accion = this.pilaDeshacer.verTope();
        if (accion === null) return false;

        if (accion.tipo === "AGREGAR") {
            const lista = this.registro.historiales[accion.mascota];
            if (!lista || lista.eliminar((dato) => dato === accion.atencion) === null) {
                throw new Error("No se pudo deshacer la atención agregada.");
            }
        } else if (accion.tipo === "ELIMINAR") {
            const lista = this.registro.historiales[accion.mascota];
            if (!lista) {
                throw new Error("No se encontró el historial para restaurar la atención.");
            }

            if (accion.datoAnterior === null) {
                lista.agregarAlInicio(accion.atencion);
            } else if (!lista.insertarDespuesDe(
                (dato) => dato === accion.datoAnterior,
                accion.atencion,
            )) {
                throw new Error("No se pudo restaurar la posición original de la atención.");
            }
        } else {
            throw new Error(`Tipo de acción desconocido: ${accion.tipo}`);
        }

        this.pilaDeshacer.desapilar();
        this.pilaRehacer.apilar(accion);
        return true;
    }

    rehacer() {
        const accion = this.pilaRehacer.verTope();
        if (accion === null) return false;

        if (accion.tipo === "AGREGAR") {
            this.registro.registrarAtencion(accion.mascota, accion.atencion);
        } else if (accion.tipo === "ELIMINAR") {
            const lista = this.registro.historiales[accion.mascota];
            if (!lista || lista.eliminar((dato) => dato === accion.atencion) === null) {
                throw new Error("No se pudo rehacer la eliminación de la atención.");
            }
        } else {
            throw new Error(`Tipo de acción desconocido: ${accion.tipo}`);
        }

        this.pilaRehacer.desapilar();
        this.pilaDeshacer.apilar(accion);
        return true;
    }
}

module.exports = { Editor };