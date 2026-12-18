const assert = require("node:assert/strict");
const { Cola } = require("../src/estructuras/Cola.js");

const cola = new Cola();

assert.equal(cola.estaVacia(), true);
assert.equal(cola.tamanio(), 0);
assert.equal(cola.verFrente(), null);
assert.equal(cola.desencolar(), null);
assert.equal(cola.frente, null);
assert.equal(cola.final, null);

const turnos = [
    { mascota: "Lola", tutor: "Ana", horaLlegada: "09:00", motivo: "Vacunación" },
    { mascota: "Toby", tutor: "Luis", horaLlegada: "09:15", motivo: "Control" },
    { mascota: "Mía", tutor: "Sofía", horaLlegada: "09:30", motivo: "Consulta" },
    { mascota: "Rocky", tutor: "Pedro", horaLlegada: "09:45", motivo: "Curación" },
    { mascota: "Nina", tutor: "Elena", horaLlegada: "10:00", motivo: "Revisión" }
];

for (const turno of turnos) {
    cola.encolar(turno);
}

assert.equal(cola.estaVacia(), false);
assert.equal(cola.tamanio(), turnos.length);
assert.equal(cola.verFrente(), turnos[0]);

for (const turno of turnos) {
    assert.equal(cola.desencolar(), turno);
}

assert.equal(cola.estaVacia(), true);
assert.equal(cola.frente, null);
assert.equal(cola.final, null);
assert.equal(cola.tamanio(), 0);
assert.equal(cola.desencolar(), null);

console.log("Pruebas funcionales: cola vacía y cinco turnos FIFO correctos.");

const cantidadTurnos = 100_000;
const turnosBenchmark = Array.from({ length: cantidadTurnos }, (_, i) => ({
    mascota: `Mascota ${i}`,
    tutor: `Tutor ${i}`,
    horaLlegada: `${Math.floor(i / 60)}:${String(i % 60).padStart(2, "0")}`,
    motivo: "Consulta"
}));

const colaBenchmark = new Cola();
console.time("Cola enlazada (100.000 encolar + desencolar)");
for (const turno of turnosBenchmark) {
    colaBenchmark.encolar(turno);
}
for (let i = 0; i < cantidadTurnos; i++) {
    colaBenchmark.desencolar();
}
console.timeEnd("Cola enlazada (100.000 encolar + desencolar)");
assert.equal(colaBenchmark.estaVacia(), true);
assert.equal(colaBenchmark.frente, null);
assert.equal(colaBenchmark.final, null);
assert.equal(colaBenchmark.tamanio(), 0);

const colaArray = [];
console.time("Array push + shift (100.000 encolar + desencolar)");
for (const turno of turnosBenchmark) {
    colaArray.push(turno);
}
for (let i = 0; i < cantidadTurnos; i++) {
    colaArray.shift();
}
console.timeEnd("Array push + shift (100.000 encolar + desencolar)");
assert.equal(colaArray.length, 0);
