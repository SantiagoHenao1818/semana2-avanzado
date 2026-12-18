const { Nodo } = require("./Nodo.js");

class Pila {
    constructor() {
        this.tope = null;
        this.cantidad = 0;
    }

    estaVacia() {
        return this.tope === null;
    }

    tamanio() {
        return this.cantidad;
    }

    verTope() {
        return this.tope ? this.tope.dato : null;
    }

    apilar(dato) {
        const nuevo = new Nodo(dato);
        nuevo.siguiente = this.tope;
        this.tope = nuevo;
        this.cantidad++;
    }

    desapilar() {
        if (this.estaVacia()) {
            return null;
        }
        const valor = this.tope.dato;
        this.tope = this.tope.siguiente;
        this.cantidad--;
        return valor;
    }
}

module.exports = { Pila };