const { Nodo } = require("../src/estructuras/Nodo.js");

const nodo1 = new Nodo({
    fecha: "02/02",
    motivo: "Vacunación",
    veterinario: "Dra. Ríos",
    costo: 85000,
});
const nodo2 = new Nodo({
    fecha: "15/03",
    motivo: "Control de peso",
    veterinario: "Dr. Gómez",
    costo: 40000,
});
const nodo3 = new Nodo({
    fecha: "20/05",
    motivo: "Limpieza dental",
    veterinario: "Dra. Ríos",
    costo: 150000,
});

nodo1.siguiente = nodo2;
nodo2.siguiente = nodo3;
const cabeza = nodo1;

console.log("Historial clínico de Lola (gata de 4 años):");
let actual = cabeza;
while (actual !== null) {
    const atencion = actual.dato;
    console.log(
        `${atencion.fecha} | ${atencion.motivo} | ${atencion.veterinario} | $${atencion.costo.toLocaleString("es-CO")}`,
    );
    actual = actual.siguiente;
}

let costoTotal = 0;
actual = cabeza;
while (actual !== null) {
    costoTotal += actual.dato.costo;
    actual = actual.siguiente;
}
console.log(`Costo total: $${costoTotal.toLocaleString("es-CO")}`);

nodo1.siguiente = null;
console.log("\nRecorrido después de perder el enlace desde el primer nodo:");
actual = cabeza;
while (actual !== null) {
    console.log(actual.dato.motivo);
    actual = actual.siguiente;
}
