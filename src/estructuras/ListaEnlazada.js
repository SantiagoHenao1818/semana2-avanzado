const { Nodo } = require("./Nodo.js");

class ListaEnlazada {
    constructor() {
        this.cabeza = null;
        this.cola = null;
        this.tamanio = 0;
    }

    estaVacia() {
        return this.cabeza === null;
    }

    obtenerTamanio() {
        return this.tamanio;
    }

    agregar_inicio(dato) {
        const newNodo = new Nodo(dato);

        if (this.cabeza === null) {
            this.cabeza = newNodo;
            this.cola = newNodo;
        } else {
            newNodo.siguiente = this.cabeza;
            this.cabeza = newNodo;
        }

        this.tamanio++;
    }

    agregar_final(dato) {
        const newNodo = new Nodo(dato);

        if (this.cabeza === null) {
            this.cabeza = newNodo;
            this.cola = newNodo;
            this.tamanio++;
            return;
        }

        this.cola.siguiente = newNodo;
        this.cola = newNodo;
        this.tamanio++;
    }

    agregarAlInicio(dato) {
        this.agregar_inicio(dato);
    }

    agregarAlFinal(dato) {
        this.agregar_final(dato);
    }

    recorrer(callback) {
        let actual = this.cabeza;
        while (actual !== null) {
            callback(actual.dato);
            actual = actual.siguiente;
        }
    }

    aArreglo() {
        const elementos = [];
        this.recorrer((dato) => {
            elementos.push(dato);
        });
        return elementos;
    }

    buscar(condicion) {
        let actual = this.cabeza;
        while (actual !== null) {
            if (condicion(actual.dato)) {
                return actual.dato;
            }
            actual = actual.siguiente;
        }
        return null;
    }

    insertarDespuesDe(condicion, dato) {
        let actual = this.cabeza;

        while (actual !== null) {
            if (condicion(actual.dato)) {
                const nuevoNodo = new Nodo(dato);
                nuevoNodo.siguiente = actual.siguiente;
                actual.siguiente = nuevoNodo;

                if (actual === this.cola) {
                    this.cola = nuevoNodo;
                }

                this.tamanio++;
                return true;
            }
            actual = actual.siguiente;
        }

        return false;
    }

    eliminar(condicion) {
        let anterior = null;
        let actual = this.cabeza;

        while (actual !== null) {
            if (condicion(actual.dato)) {
                const datoEliminado = actual.dato;

                if (anterior === null) {
                    this.cabeza = actual.siguiente;
                } else {
                    anterior.siguiente = actual.siguiente;
                }

                if (actual === this.cola) {
                    this.cola = anterior;
                }

                actual.siguiente = null;
                this.tamanio--;
                return datoEliminado;
            }

            anterior = actual;
            actual = actual.siguiente;
        }

        return null;
    }

    tamanioRecursivo() {
        return this._contarNodosRecursivo(this.cabeza);
    }

    _contarNodosRecursivo(actual) {
        if (actual === null) {
            return 0;
        }

        return 1 + this._contarNodosRecursivo(actual.siguiente);
    }

    costoTotalRecursivo() {
        return this._sumarCostosRecursivo(this.cabeza);
    }

    _sumarCostosRecursivo(actual) {
        if (actual === null) {
            return 0;
        }

        return actual.dato.costo + this._sumarCostosRecursivo(actual.siguiente);
    }

    buscarRecursivo(condicion) {
        return this._buscarRecursivo(this.cabeza, condicion);
    }

    _buscarRecursivo(actual, condicion) {
        if (actual === null) {
            return null;
        }

        if (condicion(actual.dato)) {
            return actual.dato;
        }

        return this._buscarRecursivo(actual.siguiente, condicion);
    }

    imprimirAlReves() {
        this._imprimirAlReves(this.cabeza);
    }

    _imprimirAlReves(actual) {
        if (actual === null) {
            return;
        }

        this._imprimirAlReves(actual.siguiente);
        console.log(actual.dato);
    }
}

module.exports = { ListaEnlazada };