const assert = require("node:assert/strict");
const { Nodo } = require("../src/estructuras/Nodo.js");
const { ListaEnlazada } = require("../src/estructuras/ListaEnlazada.js");
const { Cola } = require("../src/estructuras/Cola.js");
const { Pila } = require("../src/estructuras/Pila.js");
const { RegistroClinico } = require("../src/dominio/RegistroClinico.js");
const { Recepcion } = require("../src/dominio/Recepcion.js");
const { Editor } = require("../src/dominio/Editor.js");
const {
    catalogo,
    contarServicios,
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
    serviciosEnRango,
} = require("../src/dominio/catalogo.js");
const { simularManana } = require("../src/simulacion.js");

let fallas = 0;

function probar(nombre, prueba) {
    try {
        prueba();
        console.log(`OK - ${nombre}`);
    } catch (error) {
        fallas++;
        console.log(`FALLA - ${nombre}: ${error.message}`);
    }
}

probar("Nodo: guarda el dato y empieza sin enlace", () => {
    const nodo = new Nodo("atención");
    assert.equal(nodo.dato, "atención");
    assert.equal(nodo.siguiente, null);
});

probar("Lista enlazada: agrega y elimina; maneja lista vacía", () => {
    const lista = new ListaEnlazada();
    assert.equal(lista.buscar(() => true), null);
    assert.equal(lista.eliminar(() => true), null);
    lista.agregarAlFinal("A");
    lista.agregarAlFinal("B");
    assert.deepEqual(lista.aArreglo(), ["A", "B"]);
    assert.equal(lista.tamanio, 2);
    assert.equal(lista.eliminar((dato) => dato === "A"), "A");
    assert.deepEqual(lista.aArreglo(), ["B"]);
});

probar("Lista recursiva: resultados coinciden con historiales iterativos", () => {
    const historiales = {
        Lola: [
            { motivo: "Vacunación anual", costo: 85000 },
            { motivo: "Control de peso", costo: 40000 },
            { motivo: "Limpieza dental", costo: 150000 },
        ],
        Toby: [
            { motivo: "Consulta por cojera", costo: 60000 },
            { motivo: "Radiografía de pata", costo: 120000 },
            { motivo: "Vacunación anual", costo: 85000 },
        ],
        "Mía": [
            { motivo: "Esterilización", costo: 280000 },
            { motivo: "Control posquirúrgico", costo: 0 },
        ],
    };

    for (const [mascota, atenciones] of Object.entries(historiales)) {
        const lista = new ListaEnlazada();
        for (const atencion of atenciones) {
            lista.agregarAlFinal(atencion);
        }

        let tamanioIterativo = 0;
        let costoIterativo = 0;
        lista.recorrer((atencion) => {
            tamanioIterativo++;
            costoIterativo += atencion.costo;
        });

        assert.equal(lista.tamanioRecursivo(), tamanioIterativo, `${mascota}: tamaño`);
        assert.equal(lista.costoTotalRecursivo(), costoIterativo, `${mascota}: costo`);
        assert.strictEqual(
            lista.buscarRecursivo((atencion) => atencion.motivo.includes("Vacun")),
            lista.buscar((atencion) => atencion.motivo.includes("Vacun")),
            `${mascota}: búsqueda`,
        );

        const salida = [];
        const logOriginal = console.log;
        console.log = (dato) => salida.push(dato);
        try {
            lista.imprimirAlReves();
        } finally {
            console.log = logOriginal;
        }
        assert.deepEqual(salida, [...atenciones].reverse(), `${mascota}: orden inverso`);
    }

    const vacia = new ListaEnlazada();
    assert.equal(vacia.tamanioRecursivo(), 0);
    assert.equal(vacia.costoTotalRecursivo(), 0);
    assert.equal(vacia.buscarRecursivo(() => true), null);
});

probar("Lista recursiva: 100.000 nodos exceden la pila de llamadas", () => {
    const listaGrande = new ListaEnlazada();
    for (let i = 0; i < 100000; i++) {
        listaGrande.agregarAlFinal({ costo: 1 });
    }

    assert.throws(() => listaGrande.tamanioRecursivo(), RangeError);
});

probar("Cola: respeta FIFO y desencolar vacío devuelve null", () => {
    const cola = new Cola();
    assert.equal(cola.desencolar(), null);
    assert.equal(cola.verFrente(), null);
    cola.encolar("primero");
    cola.encolar("segundo");
    assert.equal(cola.verFrente(), "primero");
    assert.equal(cola.desencolar(), "primero");
    assert.equal(cola.desencolar(), "segundo");
    assert.equal(cola.desencolar(), null);
    assert.equal(cola.estaVacia(), true);
});

probar("Pila: respeta LIFO y desapilar vacío devuelve null", () => {
    const pila = new Pila();
    assert.equal(pila.desapilar(), null);
    assert.equal(pila.verTope(), null);
    pila.apilar("primero");
    pila.apilar("segundo");
    assert.equal(pila.verTope(), "segundo");
    assert.equal(pila.desapilar(), "segundo");
    assert.equal(pila.desapilar(), "primero");
    assert.equal(pila.desapilar(), null);
    assert.equal(pila.estaVacia(), true);
});

probar("Registro clínico: registra atenciones y responde por mascotas sin historial", () => {
    const registro = new RegistroClinico();
    registro.registrarAtencion("Lola", { motivo: "Control", costo: 40000 });
    assert.deepEqual(registro.resumenMascota("Lola"), { atenciones: 1, costoTotal: 40000 });
    assert.deepEqual(registro.resumenMascota("Toby"), { atenciones: 0, costoTotal: 0 });
});

probar("Recepción: prioriza urgencias y tolera sala vacía", () => {
    const recepcion = new Recepcion();
    const general = { mascota: "Toby", tipo: "General" };
    const urgencia = { mascota: "Luna", tipo: "Urgencia" };
    assert.equal(recepcion.estaVacia(), true);
    recepcion.registrarLlegada(general);
    recepcion.registrarLlegada(urgencia);
    assert.equal(recepcion.llamarSiguiente(), urgencia);
    assert.equal(recepcion.llamarSiguiente(), general);

    const logOriginal = console.log;
    console.log = () => {};
    try {
        assert.equal(recepcion.llamarSiguiente(), null);
    } finally {
        console.log = logOriginal;
    }
    assert.equal(recepcion.estaVacia(), true);
});

probar("Editor: deshace, rehace y descarta rehacer tras una acción nueva", () => {
    const editor = new Editor(new RegistroClinico());
    const atencion = { motivo: "Vacunación", costo: 85000 };
    assert.equal(editor.deshacer(), false);
    assert.equal(editor.rehacer(), false);

    editor.agregar("Lola", atencion);
    assert.equal(editor.deshacer(), true);
    assert.equal(editor.registro.historiales.Lola.estaVacia(), true);
    assert.equal(editor.rehacer(), true);
    assert.strictEqual(editor.registro.historiales.Lola.cabeza.dato, atencion);
    assert.equal(editor.deshacer(), true);
    editor.agregar("Lola", { motivo: "Control", costo: 40000 });
    assert.equal(editor.rehacer(), false);
    assert.deepEqual(
        editor.registro.historiales.Lola.aArreglo().map((dato) => dato.motivo),
        ["Control"],
    );
});

probar("Catálogo: ruta profunda, paquete y cinco servicios en rango", () => {
    const cirugias = catalogo.subcategorias.find((categoria) => categoria.nombre === "Cirugías");
    assert.equal(contarServicios(catalogo), 9);
    assert.strictEqual(buscarServicio(catalogo, "Gata").precio, 280000);
    assert.deepEqual(
        rutaDeServicio(catalogo, "Gata"),
        ["Patitas", "Cirugías", "Esterilización", "Gata"],
    );
    assert.equal(precioPaquete(cirugias), 702000);
    assert.equal(serviciosEnRango(catalogo, 80000, 150000).length, 5);
});

probar("Catálogo: inexistentes y categoría vacía", () => {
    const vacia = { nombre: "Vacía", servicios: [], subcategorias: [] };
    assert.equal(buscarServicio(catalogo, "Peluquería"), null);
    assert.equal(rutaDeServicio(catalogo, "Peluquería"), null);
    assert.equal(precioPaquete(vacia), 0);
    assert.deepEqual(serviciosEnRango(vacia, 80000, 150000), []);
});

probar("Simulación: completa siete turnos y corrige el registro", () => {
    const resultado = simularManana();
    assert.equal(resultado.atendidos.length, 7);
    assert.deepEqual(
        resultado.atendidos.map((turno) => turno.mascota),
        ["Toby", "Luna", "Kira", "Rocky", "Max", "Simón", "Nala"],
    );
    assert.deepEqual(resultado.correccion, {
        mascotaCorrecta: "Toby",
        mascotaEquivocada: "Max",
        deshacer: true,
        rehacer: true,
        deshacerFinal: true,
    });
    for (const turno of resultado.atendidos) {
        assert.strictEqual(
            resultado.registro.historiales[turno.mascota].buscar((dato) => dato === turno.atencion),
            turno.atencion,
        );
    }
});

if (fallas > 0) {
    process.exitCode = 1;
} else {
    console.log("\nTodas las pruebas pasaron.");
}
