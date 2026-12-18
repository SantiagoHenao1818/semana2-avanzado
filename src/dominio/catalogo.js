const assert = require("node:assert/strict");

const catalogo = {
    nombre: "Patitas",
    servicios: [],
    subcategorias: [
        {
            nombre: "Consultas",
            servicios: [
                { nombre: "Consulta general", precio: 80000 },
                { nombre: "Control preventivo", precio: 100000 },
                { nombre: "Consulta de seguimiento", precio: 150000 },
            ],
            subcategorias: [],
        },
        {
            nombre: "Vacunación",
            servicios: [
                { nombre: "Vacuna anual", precio: 85000 },
                { nombre: "Vacuna antirrábica", precio: 120000 },
            ],
            subcategorias: [],
        },
        {
            nombre: "Cirugías",
            servicios: [],
            subcategorias: [
                {
                    nombre: "Esterilización",
                    servicios: [
                        { nombre: "Gata", precio: 280000 },
                        { nombre: "Perro", precio: 500000 },
                    ],
                    subcategorias: [],
                },
            ],
        },
        {
            nombre: "Especializada",
            servicios: [
                { nombre: "Dermatología", precio: 180000 },
                { nombre: "Cardiología", precio: 200000 },
            ],
            subcategorias: [],
        },
    ],
};

function contarServicios(categoria) {
    let total = categoria.servicios.length;

    for (const subcategoria of categoria.subcategorias) {
        total += contarServicios(subcategoria);
    }

    return total;
}

function listarCatalogo(categoria, nivel = 0) {
    const sangria = " ".repeat(nivel * 2);
    console.log(`${sangria}${categoria.nombre}`);

    for (const servicio of categoria.servicios) {
        console.log(
            `${sangria}  - ${servicio.nombre}: $${servicio.precio.toLocaleString("es-CO")}`,
        );
    }

    for (const subcategoria of categoria.subcategorias) {
        listarCatalogo(subcategoria, nivel + 1);
    }
}

function profundidad(categoria) {
    if (categoria.subcategorias.length === 0) {
        return 1;
    }

    let profundidadMaxima = 0;
    for (const subcategoria of categoria.subcategorias) {
        profundidadMaxima = Math.max(profundidadMaxima, profundidad(subcategoria));
    }

    return profundidadMaxima + 1;
}

function buscarServicio(categoria, nombre) {
    for (const servicio of categoria.servicios) {
        if (servicio.nombre === nombre) {
            return servicio;
        }
    }

    for (const subcategoria of categoria.subcategorias) {
        const encontrado = buscarServicio(subcategoria, nombre);
        if (encontrado !== null) {
            return encontrado;
        }
    }

    return null;
}

function buscarRuta(categoria, nombre) {
    for (const servicio of categoria.servicios) {
        if (servicio.nombre === nombre) {
            return [categoria.nombre, servicio.nombre];
        }
    }

    for (const subcategoria of categoria.subcategorias) {
        const ruta = buscarRuta(subcategoria, nombre);
        if (ruta !== null) {
            return [categoria.nombre, ...ruta];
        }
    }

    return null;
}

function rutaDeServicio(categoria, nombre) {
    return buscarRuta(categoria, nombre);
}

function sumarServicios(categoria) {
    let total = 0;
    for (const servicio of categoria.servicios) {
        total += servicio.precio;
    }

    for (const subcategoria of categoria.subcategorias) {
        total += sumarServicios(subcategoria);
    }

    return total;
}

function precioPaquete(categoria) {
    return sumarServicios(categoria) * 0.9;
}

function serviciosEnRango(categoria, min, max) {
    const encontrados = [];

    for (const servicio of categoria.servicios) {
        if (servicio.precio >= min && servicio.precio <= max) {
            encontrados.push(servicio);
        }
    }

    for (const subcategoria of categoria.subcategorias) {
        encontrados.push(...serviciosEnRango(subcategoria, min, max));
    }

    return encontrados;
}

function demostrarCatalogo() {
    const especializada = catalogo.subcategorias.find(
        (categoria) => categoria.nombre === "Especializada",
    );
    const cirugias = catalogo.subcategorias.find(
        (categoria) => categoria.nombre === "Cirugías",
    );

    assert.ok(especializada);
    assert.ok(cirugias);

    const serviciosOriginales = contarServicios(catalogo);
    const profundidadOriginal = profundidad(catalogo);
    const consultaGeneral = buscarServicio(catalogo, "Consulta general");
    const gata = buscarServicio(catalogo, "Gata");
    const rango = serviciosEnRango(catalogo, 80000, 150000);
    const categoriaVacia = {
        nombre: "Vacía",
        servicios: [],
        subcategorias: [],
    };

    assert.equal(serviciosOriginales, 9);
    assert.equal(profundidadOriginal, 3);
    assert.equal(profundidad(especializada), 1);
    assert.equal(contarServicios(cirugias), 2);
    assert.equal(consultaGeneral.precio, 80000);
    assert.equal(gata.precio, 280000);
    assert.equal(buscarServicio(catalogo, "Peluquería"), null);
    assert.deepEqual(
        rutaDeServicio(catalogo, "Consulta general"),
        ["Patitas", "Consultas", "Consulta general"],
    );
    assert.deepEqual(
        rutaDeServicio(catalogo, "Gata"),
        ["Patitas", "Cirugías", "Esterilización", "Gata"],
    );
    assert.equal(rutaDeServicio(catalogo, "Peluquería"), null);
    assert.equal(precioPaquete(cirugias), 702000);
    assert.equal(sumarServicios(cirugias), 780000);
    assert.deepEqual(
        rango.map((servicio) => servicio.nombre),
        [
            "Consulta general",
            "Control preventivo",
            "Consulta de seguimiento",
            "Vacuna anual",
            "Vacuna antirrábica",
        ],
    );
    assert.equal(rango.length, 5);
    assert.equal(buscarServicio(categoriaVacia, "Nada"), null);
    assert.equal(rutaDeServicio(categoriaVacia, "Nada"), null);
    assert.equal(precioPaquete(categoriaVacia), 0);
    assert.deepEqual(serviciosEnRango(categoriaVacia, 80000, 150000), []);
    assert.equal(profundidad(categoriaVacia), 1);

    const categoriaConCoincidenciaTemprana = {
        nombre: "Prueba de retorno temprano",
        servicios: [{ nombre: "Coincide", precio: 1 }],
        get subcategorias() {
            throw new Error("La búsqueda siguió después de encontrar el servicio.");
        },
    };
    assert.deepEqual(
        buscarServicio(categoriaConCoincidenciaTemprana, "Coincide"),
        { nombre: "Coincide", precio: 1 },
    );

    console.log(`Catálogo original: ${serviciosOriginales} servicios, ${profundidadOriginal} niveles.`);
    console.log(`Paquete Cirugías: $${precioPaquete(cirugias).toLocaleString("es-CO")}`);
    console.log(`Servicios entre $80.000 y $150.000: ${rango.length}`);
    listarCatalogo(catalogo);

    especializada.subcategorias.push({
        nombre: "Oftalmología",
        servicios: [
            { nombre: "Examen oftalmológico", precio: 220000 },
        ],
        subcategorias: [],
    });

    const serviciosActualizados = contarServicios(catalogo);
    const profundidadActualizada = profundidad(catalogo);

    assert.equal(serviciosActualizados, 10);
    assert.equal(profundidad(especializada), 2);
    assert.equal(profundidadActualizada, 3);
    assert.equal(serviciosEnRango(catalogo, 80000, 150000).length, 5);

    console.log(`\nCatálogo actualizado: ${serviciosActualizados} servicios, ${profundidadActualizada} niveles.`);
    listarCatalogo(catalogo);
}

module.exports = {
    catalogo,
    contarServicios,
    listarCatalogo,
    profundidad,
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
    serviciosEnRango,
};

if (require.main === module) {
    demostrarCatalogo();
}
