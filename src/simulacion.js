import { Recepcion } from "./Recepcion.js";
import { RegistroClinico } from "./RegistroClinico.js";
import { Editor } from "./Editor.js";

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
const registro = new RegistroClinico();
const editor = new Editor(registro);
const atendidos = [];
let indiceLlegada = 0;
let tiempoActual = 0;
let turnoEnAtencion = null;
let horaFinAtencion = 0;
let errorRecepcionistaCorregido = false;

function registrarAtencionTerminada(turno) {
    const atencion = {
        fecha: null,
        motivo: turno.motivo,
        veterinario: null,
        costo: null,
        tipo: turno.tipo,
        horaLlegada: turno.horaLlegada,
        horaAtencion: turno.horaAtencion,
        tiempoEspera: turno.tiempoEspera,
    };
    turno.atencion = atencion;

    const mascotaRegistrada = !errorRecepcionistaCorregido && turno.mascota === "Toby"
        ? "Max"
        : turno.mascota;

    if (mascotaRegistrada !== turno.mascota) {
        editor.agregar(mascotaRegistrada, atencion);
        console.log(`\nError detectado: atención de ${turno.mascota} registrada en ${mascotaRegistrada}.`);

        if (!editor.deshacer()) {
            throw new Error("No se pudo deshacer el registro equivocado.");
        }

        const historialIncorrecto = registro.historiales[mascotaRegistrada];
        if (historialIncorrecto.buscar((dato) => dato === atencion) !== null) {
            throw new Error("La atención equivocada sigue en el historial.");
        }

        console.log("Registro equivocado deshecho; se guardará en el historial correcto.");
        errorRecepcionistaCorregido = true;
    }

    editor.agregar(turno.mascota, atencion);
}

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
        registrarAtencionTerminada(turnoEnAtencion);
        turnoEnAtencion = null;
    }

    if (turnoEnAtencion === null && !recepcion.estaVacia()) {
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

if (recepcion.llamarSiguiente() !== null) {
    throw new Error("Quedaron turnos sin atender al terminar la mañana.");
}

for (const turno of atendidos) {
    const historial = registro.historiales[turno.mascota];
    if (!historial || historial.buscar((atencion) => atencion === turno.atencion) === null) {
        throw new Error(`La atención de ${turno.mascota} no quedó registrada correctamente.`);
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

console.log("\nHistoriales actualizados:");
for (const turno of atendidos) {
    console.log(`${turno.mascota}:`);
    let actual = registro.historiales[turno.mascota].cabeza;

    while (actual !== null) {
        const atencion = actual.dato;
        console.log(
            `  ${formatearHora(atencion.horaAtencion)} | ${atencion.tipo} | `
            + `${atencion.motivo} | espera ${atencion.tiempoEspera} min`,
        );
        actual = actual.siguiente;
    }
}
