const { RegistroClinico } = require("./dominio/RegistroClinico.js");

const registro = new RegistroClinico();

registro.registrarAtencion("Lola", {
    fecha: "02/02",
    motivo: "Vacunación anual",
    veterinario: "Dra. Ríos",
    costo: 85000,
});
registro.registrarAtencion("Lola", {
    fecha: "15/03",
    motivo: "Control de peso",
    veterinario: "Dr. Gómez",
    costo: 40000,
});
registro.registrarAtencion("Lola", {
    fecha: "20/05",
    motivo: "Limpieza dental",
    veterinario: "Dra. Ríos",
    costo: 150000,
});

registro.registrarAtencion("Toby", {
    fecha: "10/01",
    motivo: "Consulta por cojera",
    veterinario: "Dr. Gómez",
    costo: 60000,
});
registro.registrarAtencion("Toby", {
    fecha: "12/01",
    motivo: "Radiografía de pata",
    veterinario: "Dr. Gómez",
    costo: 120000,
});
registro.registrarAtencion("Toby", {
    fecha: "05/04",
    motivo: "Vacunación anual",
    veterinario: "Dra. Ríos",
    costo: 85000,
});

registro.registrarAtencion("Mía", {
    fecha: "18/02",
    motivo: "Esterilización",
    veterinario: "Dra. Ríos",
    costo: 280000,
});
registro.registrarAtencion("Mía", {
    fecha: "25/02",
    motivo: "Control posquirúrgico",
    veterinario: "Dra. Ríos",
    costo: 0,
});

const especies = {
    Lola: "gata",
    Toby: "perro",
    "Mía": "gata",
};

for (const mascota of Object.keys(registro.historiales)) {
    const lista = registro.historiales[mascota];
    const resumen = registro.resumenMascota(mascota);
    const ultimaVacunacion = registro.ultimaVacunacion(mascota);

    console.log(`\n=== ${mascota} (${especies[mascota]}) ===`);

    let actual = lista.cabeza;
    while (actual !== null) {
        const atencion = actual.dato;
        console.log(
            `${atencion.fecha} | ${atencion.motivo} | ${atencion.veterinario} | $${atencion.costo.toLocaleString("es-CO")}`,
        );
        actual = actual.siguiente;
    }

    console.log(`Atenciones: ${resumen.atenciones}`);
    console.log(`Costo total: $${resumen.costoTotal.toLocaleString("es-CO")}`);
    console.log(
        `Última vacunación: ${
            ultimaVacunacion
                ? `${ultimaVacunacion.fecha} - ${ultimaVacunacion.motivo}`
                : "sin registro"
        }`,
    );
}