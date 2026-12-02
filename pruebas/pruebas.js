import { ListaEnlazada } from "../src/ListaEnlazada.js";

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