import assert from "node:assert/strict";
import { ListaEnlazada } from "../src/ListaEnlazada.js";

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
