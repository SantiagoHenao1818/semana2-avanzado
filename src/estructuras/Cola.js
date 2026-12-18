const { Nodo } = require("./Nodo.js");

class Cola {
    constructor() {
        this.frente = null;
        this.final = null;
        this.cantidad = 0;
    }

    encolar(dato) {
        const nuevo = new Nodo(dato);

        if (this.frente === null) {
            this.frente = nuevo;
            this.final = nuevo;
        } else {
            this.final.siguiente = nuevo;
            this.final = nuevo;
        }

        this.cantidad++;
    }

    desencolar() {
        if (this.frente === null) {
            return null;
        }

        const dato = this.frente.dato;
        this.frente = this.frente.siguiente;
        this.cantidad--;

        if (this.frente === null) {
            this.final = null;
        }

        return dato;
    }

    verFrente() {
        return this.frente ? this.frente.dato : null;
    }

    estaVacia() {
        return this.frente === null;
    }

    tamanio() {
        return this.cantidad;
    }
}

module.exports = { Cola };
