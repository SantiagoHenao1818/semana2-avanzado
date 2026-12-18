const assert = require("node:assert/strict");
const { ListaEnlazada } = require("../src/estructuras/ListaEnlazada.js");
const { RegistroClinico } = require("../src/dominio/RegistroClinico.js");
const { Editor } = require("../src/dominio/Editor.js");

function revisarCaso(titulo, lista) {
    console.log(`\n--- ${titulo} ---`);
    console.log("aArreglo():", lista.aArreglo());
    console.log("cabeza:", lista.cabeza?.dato ?? null);
    console.log("cola:", lista.cola?.dato ?? null);
    console.log("cabeza === cola:", lista.cabeza !== null && lista.cabeza === lista.cola);
    console.log("tamanio:", lista.obtenerTamanio(), "| estaVacia:", lista.estaVacia());
}

const c1 = new ListaEnlazada();
c1.agregarAlFinal({ fecha: "02/02", motivo: "Vacunación", veterinario: "Dra. Ríos", costo: 85000 });
revisarCaso("1. Final en lista vacía", c1);

const c2 = new ListaEnlazada();
c2.agregarAlFinal({ fecha: "02/02", motivo: "Vacunación", veterinario: "Dra. Ríos", costo: 85000 });
c2.agregarAlFinal({ fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 });
revisarCaso("2. Final en lista con 1 nodo", c2);

const c3 = new ListaEnlazada();
c3.agregarAlFinal({ fecha: "02/02", motivo: "Vacunación", veterinario: "Dra. Ríos", costo: 85000 });
c3.agregarAlFinal({ fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 });
c3.agregarAlFinal({ fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 });
revisarCaso("3. Final en lista con varios nodos", c3);

const c4 = new ListaEnlazada();
c4.agregarAlInicio({ fecha: "01/01", motivo: "Ficha antigua", veterinario: "Dr. Gómez", costo: 50000 });
revisarCaso("4. Inicio en lista vacía", c4);

const c5 = new ListaEnlazada();
c5.agregarAlFinal({ fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 });
c5.agregarAlInicio({ fecha: "02/02", motivo: "Vacunación", veterinario: "Dra. Ríos", costo: 85000 });
revisarCaso("5. Inicio en lista con 1 nodo", c5);

const c6 = new ListaEnlazada();
c6.agregarAlFinal({ fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 });
c6.agregarAlFinal({ fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 });
c6.agregarAlInicio({ fecha: "02/02", motivo: "Vacunación", veterinario: "Dra. Ríos", costo: 85000 });
c6.agregarAlInicio({ fecha: "10/01", motivo: "Atención previa", veterinario: "Dr. Gómez", costo: 60000 });
revisarCaso("6. Inicio en lista con varios nodos", c6);

console.log("\n--- Prueba de recorrer(callback) sobre caso 6 ---");
c6.recorrer((atencion) => {
    console.log(`${atencion.fecha} - ${atencion.motivo} ($${atencion.costo})`);
});

// Prueba Editor (Deshacer / Rehacer)//

function leerPila(pila) {
    const temp = [];
    const resumen = [];

    while (!pila.estaVacia()) {
        const item = pila.desapilar();
        temp.push(item);
        resumen.push(`${item.tipo} ${item.atencion.motivo}`);
    }

    for (let i = temp.length - 1; i >= 0; i--) {
        pila.apilar(temp[i]);
    }

    return resumen;
}

function mostrarPasoEditor(numero, descripcion, editor, mascota, esperado) {
    const historial = editor.registro.historiales[mascota]?.aArreglo().map((a) => a.motivo) ?? [];
    const pilaDeshacer = leerPila(editor.pilaDeshacer);
    const pilaRehacer = leerPila(editor.pilaRehacer);

    assert.deepEqual(historial, esperado.historial, `Paso ${numero}: historial`);
    assert.deepEqual(pilaDeshacer, esperado.deshacer, `Paso ${numero}: pilaDeshacer`);
    assert.deepEqual(pilaRehacer, esperado.rehacer, `Paso ${numero}: pilaRehacer`);

    console.log(`\nPaso ${numero}: ${descripcion}`);
    console.log("  Historial Lola:", historial);
    console.log("  pilaDeshacer (tope -> fondo):", pilaDeshacer);
    console.log("  pilaRehacer  (tope -> fondo):", pilaRehacer);
}

console.log("\n=== PRUEBA EDITOR (8 PASOS) ===");
const registro = new RegistroClinico();
const editor = new Editor(registro);
const mascota = "Lola";

assert.equal(editor.deshacer(), false);
assert.equal(editor.rehacer(), false);
console.log("Deshacer y rehacer en vacío: sin cambios.");

const atencionA = { fecha: "02/02", motivo: "A", veterinario: "Dra. Ríos", costo: 85000 };
const atencionB = { fecha: "15/03", motivo: "B", veterinario: "Dr. Gómez", costo: 40000 };
const atencionC = { fecha: "20/05", motivo: "C", veterinario: "Dra. Ríos", costo: 150000 };

editor.agregar(mascota, atencionA);
mostrarPasoEditor(1, "agregar A", editor, mascota, {
    historial: ["A"],
    deshacer: ["AGREGAR A"],
    rehacer: [],
});

editor.agregar(mascota, atencionB);
mostrarPasoEditor(2, "agregar B", editor, mascota, {
    historial: ["A", "B"],
    deshacer: ["AGREGAR B", "AGREGAR A"],
    rehacer: [],
});

assert.strictEqual(editor.eliminar(mascota, (d) => d.motivo === "A"), atencionA);
mostrarPasoEditor(3, "eliminar A", editor, mascota, {
    historial: ["B"],
    deshacer: ["ELIMINAR A", "AGREGAR B", "AGREGAR A"],
    rehacer: [],
});

assert.equal(editor.deshacer(), true);
mostrarPasoEditor(4, "deshacer (vuelve A a su posición)", editor, mascota, {
    historial: ["A", "B"],
    deshacer: ["AGREGAR B", "AGREGAR A"],
    rehacer: ["ELIMINAR A"],
});

assert.equal(editor.deshacer(), true);
mostrarPasoEditor(5, "deshacer (quita B)", editor, mascota, {
    historial: ["A"],
    deshacer: ["AGREGAR A"],
    rehacer: ["AGREGAR B", "ELIMINAR A"],
});

assert.equal(editor.rehacer(), true);
mostrarPasoEditor(6, "rehacer (vuelve B)", editor, mascota, {
    historial: ["A", "B"],
    deshacer: ["AGREGAR B", "AGREGAR A"],
    rehacer: ["ELIMINAR A"],
});

editor.agregar(mascota, atencionC);
mostrarPasoEditor(7, "agregar C (limpia rehacer)", editor, mascota, {
    historial: ["A", "B", "C"],
    deshacer: ["AGREGAR C", "AGREGAR B", "AGREGAR A"],
    rehacer: [],
});

const resultadoPaso8 = editor.rehacer();
assert.equal(resultadoPaso8, false);
mostrarPasoEditor(8, "rehacer (sin efecto)", editor, mascota, {
    historial: ["A", "B", "C"],
    deshacer: ["AGREGAR C", "AGREGAR B", "AGREGAR A"],
    rehacer: [],
});