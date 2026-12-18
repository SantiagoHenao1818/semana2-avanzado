const assert = require("node:assert/strict");
const { ListaEnlazada } = require("../src/estructuras/ListaEnlazada.js");

function verificar(lista, datosEsperados, caso) {
    assert.deepEqual(lista.aArreglo(), datosEsperados, `${caso}: orden de datos`);
    assert.equal(lista.tamanio, datosEsperados.length, `${caso}: tamanio`);
    assert.equal(lista.obtenerTamanio(), datosEsperados.length, `${caso}: obtenerTamanio`);
    assert.equal(lista.estaVacia(), datosEsperados.length === 0, `${caso}: estaVacia`);
    assert.strictEqual(
        lista.cabeza === null ? null : lista.cabeza.dato,
        datosEsperados.length === 0 ? null : datosEsperados[0],
        `${caso}: cabeza`,
    );
    assert.strictEqual(
        lista.cola === null ? null : lista.cola.dato,
        datosEsperados.length === 0 ? null : datosEsperados[datosEsperados.length - 1],
        `${caso}: cola`,
    );

    if (datosEsperados.length === 1) {
        assert.strictEqual(lista.cabeza, lista.cola, `${caso}: cabeza y cola comparten nodo`);
    }

    console.log(`${caso}: OK`);
}

function agregarYVerificar(lista, metodo, dato, datosEsperados, caso) {
    lista[metodo](dato);
    verificar(lista, datosEsperados, caso);
}

console.log("Agregar al final: lista vacía");
const finalVacia = new ListaEnlazada();
verificar(finalVacia, [], "Lista vacía inicial");
agregarYVerificar(finalVacia, "agregarAlFinal", "A", ["A"], "Después de agregar A");

console.log("\nAgregar al final: lista con un nodo");
const finalUnNodo = new ListaEnlazada();
agregarYVerificar(finalUnNodo, "agregarAlFinal", "A", ["A"], "Preparación con A");
agregarYVerificar(finalUnNodo, "agregarAlFinal", "B", ["A", "B"], "Después de agregar B");

console.log("\nAgregar al final: lista con varios nodos");
const finalVarios = new ListaEnlazada();
agregarYVerificar(finalVarios, "agregarAlFinal", "A", ["A"], "Preparación con A");
agregarYVerificar(finalVarios, "agregarAlFinal", "B", ["A", "B"], "Preparación con B");
agregarYVerificar(finalVarios, "agregarAlFinal", "C", ["A", "B", "C"], "Preparación con C");
agregarYVerificar(finalVarios, "agregarAlFinal", "N", ["A", "B", "C", "N"], "Después de agregar N");

console.log("\nAgregar al inicio: lista vacía");
const inicioVacia = new ListaEnlazada();
verificar(inicioVacia, [], "Lista vacía inicial");
agregarYVerificar(inicioVacia, "agregarAlInicio", "A", ["A"], "Después de agregar A");

console.log("\nAgregar al inicio: lista con un nodo");
const inicioUnNodo = new ListaEnlazada();
agregarYVerificar(inicioUnNodo, "agregarAlFinal", "A", ["A"], "Preparación con A");
agregarYVerificar(inicioUnNodo, "agregarAlInicio", "N", ["N", "A"], "Después de agregar N");

console.log("\nAgregar al inicio: lista con varios nodos");
const inicioVarios = new ListaEnlazada();
agregarYVerificar(inicioVarios, "agregarAlFinal", "A", ["A"], "Preparación con A");
agregarYVerificar(inicioVarios, "agregarAlFinal", "B", ["A", "B"], "Preparación con B");
agregarYVerificar(inicioVarios, "agregarAlFinal", "C", ["A", "B", "C"], "Preparación con C");
agregarYVerificar(inicioVarios, "agregarAlInicio", "N", ["N", "A", "B", "C"], "Después de agregar N");

const datosRecorridos = [];
inicioVarios.recorrer((dato) => datosRecorridos.push(dato));
assert.deepEqual(datosRecorridos, ["N", "A", "B", "C"], "recorrer ejecuta el callback en orden");
console.log("\nrecorrer(callback): OK");

console.log("\nBuscar e insertar después del primer nodo coincidente");
const listaBusqueda = new ListaEnlazada();
const datoA = { grupo: "A" };
const primerDatoB = { grupo: "B", id: 1 };
const segundoDatoB = { grupo: "B", id: 2 };
listaBusqueda.agregarAlFinal(datoA);
listaBusqueda.agregarAlFinal(primerDatoB);
listaBusqueda.agregarAlFinal(segundoDatoB);
assert.strictEqual(
    listaBusqueda.buscar((dato) => dato.grupo === "B"),
    primerDatoB,
    "buscar devuelve el primer dato coincidente",
);
assert.equal(listaBusqueda.buscar((dato) => dato.grupo === "X"), null, "buscar devuelve null si no encuentra coincidencia");
assert.equal(
    listaBusqueda.insertarDespuesDe((dato) => dato.grupo === "B", "N"),
    true,
    "insertarDespuesDe encuentra el primer nodo coincidente",
);
verificar(listaBusqueda, [datoA, primerDatoB, "N", segundoDatoB], "Insertar después del primer nodo coincidente");
assert.strictEqual(listaBusqueda.cola.dato, segundoDatoB, "insertar en un nodo no cola conserva la cola");

const listaInsertarCola = new ListaEnlazada();
listaInsertarCola.agregarAlFinal("A");
listaInsertarCola.agregarAlFinal("B");
assert.equal(
    listaInsertarCola.insertarDespuesDe((dato) => dato === "B", "N"),
    true,
    "insertarDespuesDe encuentra la cola",
);
verificar(listaInsertarCola, ["A", "B", "N"], "Insertar después de la cola");
assert.strictEqual(listaInsertarCola.cola.dato, "N", "la cola se actualiza al insertar después de ella");
assert.strictEqual(listaInsertarCola.cola.siguiente, null, "la nueva cola apunta a null");

console.log("\nEliminar en lista vacía");
const eliminarVacia = new ListaEnlazada();
assert.equal(eliminarVacia.eliminar((dato) => dato === "A"), null, "eliminar devuelve null en lista vacía");
verificar(eliminarVacia, [], "Eliminar en lista vacía");

console.log("\nEliminar el único nodo");
const eliminarUnico = new ListaEnlazada();
eliminarUnico.agregarAlFinal("A");
const unicoEliminado = eliminarUnico.cabeza;
assert.equal(eliminarUnico.eliminar((dato) => dato === "A"), "A", "eliminar devuelve el dato eliminado");
verificar(eliminarUnico, [], "Eliminar el único nodo");
assert.strictEqual(unicoEliminado.siguiente, null, "el nodo eliminado queda desconectado");

console.log("\nEliminar la cabeza");
const eliminarCabeza = new ListaEnlazada();
eliminarCabeza.agregarAlFinal("A");
eliminarCabeza.agregarAlFinal("B");
eliminarCabeza.agregarAlFinal("C");
const cabezaEliminada = eliminarCabeza.cabeza;
assert.equal(eliminarCabeza.eliminar((dato) => dato === "A"), "A", "eliminar devuelve el dato de la cabeza");
verificar(eliminarCabeza, ["B", "C"], "Eliminar la cabeza");
assert.strictEqual(cabezaEliminada.siguiente, null, "la antigua cabeza queda desconectada");

console.log("\nEliminar un nodo intermedio");
const eliminarIntermedio = new ListaEnlazada();
eliminarIntermedio.agregarAlFinal("A");
eliminarIntermedio.agregarAlFinal("B");
eliminarIntermedio.agregarAlFinal("C");
const nodoIntermedioEliminado = eliminarIntermedio.cabeza.siguiente;
assert.equal(
    eliminarIntermedio.eliminar((dato) => dato === "B"),
    "B",
    "eliminar devuelve el dato del nodo intermedio",
);
verificar(eliminarIntermedio, ["A", "C"], "Eliminar un nodo intermedio");
assert.strictEqual(nodoIntermedioEliminado.siguiente, null, "el nodo intermedio queda desconectado");

console.log("\nEliminar la cola");
const eliminarCola = new ListaEnlazada();
eliminarCola.agregarAlFinal("A");
eliminarCola.agregarAlFinal("B");
eliminarCola.agregarAlFinal("C");
const colaEliminada = eliminarCola.cola;
assert.equal(eliminarCola.eliminar((dato) => dato === "C"), "C", "eliminar devuelve el dato de la cola");
verificar(eliminarCola, ["A", "B"], "Eliminar la cola");
assert.strictEqual(eliminarCola.cola.siguiente, null, "la nueva cola apunta a null");
assert.strictEqual(colaEliminada.siguiente, null, "la antigua cola queda desconectada");

console.log("\nEliminar un dato inexistente");
const eliminarInexistente = new ListaEnlazada();
eliminarInexistente.agregarAlFinal("A");
eliminarInexistente.agregarAlFinal("B");
const cabezaAntes = eliminarInexistente.cabeza;
const colaAntes = eliminarInexistente.cola;
assert.equal(
    eliminarInexistente.eliminar((dato) => dato === "X"),
    null,
    "eliminar devuelve null si el dato no existe",
);
verificar(eliminarInexistente, ["A", "B"], "Eliminar un dato inexistente");
assert.strictEqual(eliminarInexistente.cabeza, cabezaAntes, "la cabeza no cambia si no se elimina");
assert.strictEqual(eliminarInexistente.cola, colaAntes, "la cola no cambia si no se elimina");
