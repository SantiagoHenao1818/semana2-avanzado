const {
    catalogo,
    listarCatalogo,
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
} = require("./src/dominio/catalogo.js");
const { simularManana } = require("./src/simulacion.js");

console.log("1. Catálogo de servicios");
listarCatalogo(catalogo);

const simulacion = simularManana();

console.log("\n2. Simulación de la mañana con urgencias prioritarias");
for (const turno of simulacion.atendidos) {
    console.log(
        `${turno.mascota} (${turno.tipo}) | llegó ${simulacion.formatearHora(turno.horaLlegada)} | `
        + `atención ${simulacion.formatearHora(turno.horaAtencion)} | espera ${turno.tiempoEspera} min`,
    );
}

console.log("\n3. Corrección con deshacer y rehacer");
const correccion = simulacion.correccion;
console.log(`Registro equivocado: atención de ${correccion.mascotaCorrecta} en ${correccion.mascotaEquivocada}.`);
console.log(`Deshacer: ${correccion.deshacer ? "OK" : "FALLA"}`);
console.log(`Rehacer: ${correccion.rehacer ? "OK" : "FALLA"}`);
console.log(`Deshacer antes de guardar correctamente: ${correccion.deshacerFinal ? "OK" : "FALLA"}`);
console.log(`Pila de rehacer después de la corrección: ${simulacion.editor.pilaRehacer.tamanio()}`);

console.log("\n4. Historiales finales");
const mascotasAtendidas = new Set(simulacion.atendidos.map((turno) => turno.mascota));
for (const mascota of mascotasAtendidas) {
    const historial = simulacion.registro.historiales[mascota];
    if (historial.estaVacia()) continue;

    console.log(`${mascota}:`);
    let actual = historial.cabeza;
    while (actual !== null) {
        const atencion = actual.dato;
        console.log(
            `  ${simulacion.formatearHora(atencion.horaAtencion)} | ${atencion.motivo} | `
            + `$${atencion.costo.toLocaleString("es-CO")}`,
        );
        actual = actual.siguiente;
    }

    console.log(`  Total: $${simulacion.registro.resumenMascota(mascota).costoTotal.toLocaleString("es-CO")}`);
}

console.log("\n5. Búsqueda y paquete");
const servicio = buscarServicio(catalogo, "Gata");
const cirugias = catalogo.subcategorias.find((categoria) => categoria.nombre === "Cirugías");
console.log(`Servicio: ${servicio.nombre} ($${servicio.precio.toLocaleString("es-CO")})`);
console.log(`Ruta: ${rutaDeServicio(catalogo, servicio.nombre).join(" › ")}`);
console.log(`Paquete Cirugías con descuento: $${precioPaquete(cirugias).toLocaleString("es-CO")}`);
