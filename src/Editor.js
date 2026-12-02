import { Pila } from "./Pila.js";

export class Editor {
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
        this.registro.agregarAtencion(mascota, atencion);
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

        const objetivo = lista.buscar(condicion);
        if (!objetivo) return null;

        const borrado = lista.eliminar((d) => d === objetivo);
        if (!borrado) return null;

        this.pilaDeshacer.apilar({
            tipo: "ELIMINAR",
            mascota,
            atencion: objetivo
        });
        this._limpiarRehacer();
        return objetivo;
    }

    deshacer() {
        if (this.pilaDeshacer.estaVacia()) {
            return false;
        }

        const accion = this.pilaDeshacer.desapilar();

        if (accion.tipo === "AGREGAR") {
            const lista = this.registro.historiales[accion.mascota];
            if (lista) {
                lista.eliminar((d) => d === accion.atencion);
            }
        } else if (accion.tipo === "ELIMINAR") {
            this.registro.agregarAtencion(accion.mascota, accion.atencion);
        }

        this.pilaRehacer.apilar(accion);
        return true;
    }

    rehacer() {
        if (this.pilaRehacer.estaVacia()) {
            return false;
        }

        const accion = this.pilaRehacer.desapilar();

        if (accion.tipo === "AGREGAR") {
            this.registro.agregarAtencion(accion.mascota, accion.atencion);
        } else if (accion.tipo === "ELIMINAR") {
            const lista = this.registro.historiales[accion.mascota];
            if (lista) {
                lista.eliminar((d) => d === accion.atencion);
            }
        }

        this.pilaDeshacer.apilar(accion);
        return true;
    }
}