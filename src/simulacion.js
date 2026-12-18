const { Recepcion } = require("./dominio/Recepcion.js");
const { RegistroClinico } = require("./dominio/RegistroClinico.js");
const { Editor } = require("./dominio/Editor.js");

const duracionAtencion = 20;

function formatearHora(minutos) {
    const horas = Math.floor(minutos / 60);
    const minutosRestantes = minutos % 60;
    return `${String(horas).padStart(2, "0")}:${String(minutosRestantes).padStart(2, "0")}`;
}

function simularManana() {
    const turnos = [
        {
            horaLlegada: 8 * 60,
            mascota: "Toby",
            tipo: "General",
            motivo: "Control de vacunas",
            veterinario: "Dr. Gómez",
            costo: 60000,
        },
        {
            horaLlegada: 8 * 60 + 5,
            mascota: "Max",
            tipo: "General",
            motivo: "Revisión de piel",
            veterinario: "Dr. Gómez",
            costo: 120000,
        },
        {
            horaLlegada: 8 * 60 + 10,
            mascota: "Luna",
            tipo: "Urgencia",
            motivo: "Intoxicación",
            veterinario: "Dra. Ríos",
            costo: 150000,
        },
        {
            horaLlegada: 8 * 60 + 20,
            mascota: "Simón",
            tipo: "General",
            motivo: "Corte de uñas",
            veterinario: "Dr. Gómez",
            costo: 40000,
        },
        {
            horaLlegada: 8 * 60 + 25,
            mascota: "Kira",
            tipo: "Urgencia",
            motivo: "Herida en pata",
            veterinario: "Dra. Ríos",
            costo: 120000,
        },
        {
            horaLlegada: 8 * 60 + 40,
            mascota: "Nala",
            tipo: "General",
            motivo: "Desparasitación",
            veterinario: "Dra. Ríos",
            costo: 85000,
        },
        {
            horaLlegada: 9 * 60,
            mascota: "Rocky",
            tipo: "Urgencia",
            motivo: "Dificultad para respirar",
            veterinario: "Dra. Ríos",
            costo: 200000,
        },
    ];

    const recepcion = new Recepcion();
    const registro = new RegistroClinico();
    const editor = new Editor(registro);
    const atendidos = [];
    let indiceLlegada = 0;
    let tiempoActual = 0;
    let turnoEnAtencion = null;
    let horaFinAtencion = 0;
    let errorCorregido = false;
    let correccion = null;

    function registrarAtencionTerminada(turno) {
        const atencion = {
            fecha: "Sábado",
            motivo: turno.motivo,
            veterinario: turno.veterinario,
            costo: turno.costo,
            tipo: turno.tipo,
            horaLlegada: turno.horaLlegada,
            horaAtencion: turno.horaAtencion,
            tiempoEspera: turno.tiempoEspera,
        };
        turno.atencion = atencion;

        if (!errorCorregido && turno.mascota === "Toby") {
            const mascotaEquivocada = "Max";
            editor.agregar(mascotaEquivocada, atencion);
            const deshacer = editor.deshacer();
            const rehacer = editor.rehacer();
            const deshacerFinal = editor.deshacer();
            const historialIncorrecto = registro.historiales[mascotaEquivocada];

            if (
                !deshacer
                || !rehacer
                || !deshacerFinal
                || historialIncorrecto.buscar((dato) => dato === atencion) !== null
            ) {
                throw new Error("No se pudo corregir el registro equivocado.");
            }

            correccion = {
                mascotaCorrecta: turno.mascota,
                mascotaEquivocada,
                deshacer,
                rehacer,
                deshacerFinal,
            };
            errorCorregido = true;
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

    for (const turno of atendidos) {
        const historial = registro.historiales[turno.mascota];
        if (!historial || historial.buscar((dato) => dato === turno.atencion) === null) {
            throw new Error(`La atención de ${turno.mascota} no quedó registrada correctamente.`);
        }
    }

    return {
        atendidos,
        registro,
        editor,
        recepcion,
        correccion,
        formatearHora,
    };
}

module.exports = { simularManana, formatearHora };

if (require.main === module) {
    const { atendidos, formatearHora: hora } = simularManana();
    console.log("Orden de atención:");

    for (const turno of atendidos) {
        console.log(
            `${turno.mascota} (${turno.tipo}) | llegó ${hora(turno.horaLlegada)} | `
            + `atención ${hora(turno.horaAtencion)} | espera ${turno.tiempoEspera} min`,
        );
    }
}
