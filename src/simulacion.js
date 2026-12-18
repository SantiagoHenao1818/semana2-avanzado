import { Recepcion } from "./Recepcion.js";

const duracionAtencion = 20;
const turnos = [
    { horaLlegada: 8 * 60, mascota: "Toby", tipo: "General", motivo: "Control de vacunas" },
    { horaLlegada: 8 * 60 + 5, mascota: "Max", tipo: "General", motivo: "Revisión de piel" },
    { horaLlegada: 8 * 60 + 10, mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación" },
    { horaLlegada: 8 * 60 + 20, mascota: "Simón", tipo: "General", motivo: "Corte de uñas" },
    { horaLlegada: 8 * 60 + 25, mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata" },
    { horaLlegada: 8 * 60 + 40, mascota: "Nala", tipo: "General", motivo: "Desparasitación" },
    { horaLlegada: 9 * 60, mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar" },
];

function formatearHora(minutos) {
    const horas = Math.floor(minutos / 60);
    const minutosRestantes = minutos % 60;
    return `${String(horas).padStart(2, "0")}:${String(minutosRestantes).padStart(2, "0")}`;
}

const recepcion = new Recepcion();
const atendidos = [];
let indiceLlegada = 0;
let tiempoActual = 0;
let turnoEnAtencion = null;
let horaFinAtencion = 0;

while (indiceLlegada < turnos.length || turnoEnAtencion !== null) {
    if (turnoEnAtencion === null) {
        tiempoActual = Math.max(tiempoActual, turnos[indiceLlegada].horaLlegada);
    } else {
        const proximaLlegada = indiceLlegada < turnos.length
            ? turnos[indiceLlegada].horaLlegada
            : Infinity;
        tiempoActual = Math.min(proximaLlegada, horaFinAtencion);
    }

    while (
        indiceLlegada < turnos.length
        && turnos[indiceLlegada].horaLlegada <= tiempoActual
    ) {
        recepcion.registrarLlegada(turnos[indiceLlegada]);
        indiceLlegada++;
    }

    if (turnoEnAtencion !== null && horaFinAtencion <= tiempoActual) {
        turnoEnAtencion = null;
    }

    if (turnoEnAtencion === null) {
        const siguiente = recepcion.llamarSiguiente();

        if (siguiente !== null) {
            siguiente.horaAtencion = tiempoActual;
            siguiente.tiempoEspera = tiempoActual - siguiente.horaLlegada;
            atendidos.push(siguiente);
            turnoEnAtencion = siguiente;
            horaFinAtencion = tiempoActual + duracionAtencion;
        }
    }
}

console.log("Orden de atención:");
let esperaUrgencias = 0;
let cantidadUrgencias = 0;
let esperaGenerales = 0;
let cantidadGenerales = 0;

for (const turno of atendidos) {
    console.log(
        `${turno.mascota} (${turno.tipo}) | llegó ${formatearHora(turno.horaLlegada)} | `
        + `atención ${formatearHora(turno.horaAtencion)} | espera ${turno.tiempoEspera} min`,
    );

    if (turno.tipo === "Urgencia") {
        esperaUrgencias += turno.tiempoEspera;
        cantidadUrgencias++;
    } else {
        esperaGenerales += turno.tiempoEspera;
        cantidadGenerales++;
    }
}

console.log(`\nEspera promedio de urgencias: ${(esperaUrgencias / cantidadUrgencias).toFixed(2)} min`);
console.log(`Espera promedio de generales: ${(esperaGenerales / cantidadGenerales).toFixed(2)} min`);
