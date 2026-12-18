import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";

export const catalogo = {
    nombre: "Catálogo Patitas",
    servicios: [],
    subcategorias: [
        {
            nombre: "Consultas",
            servicios: [
                { nombre: "Consulta general", precio: 60000 },
                { nombre: "Control preventivo", precio: 40000 },
                { nombre: "Consulta de seguimiento", precio: 35000 },
            ],
            subcategorias: [],
        },
        {
            nombre: "Vacunación",
            servicios: [
                { nombre: "Vacuna anual", precio: 85000 },
                { nombre: "Vacuna antirrábica", precio: 70000 },
            ],
            subcategorias: [],
        },
        {
            nombre: "Cirugías",
            servicios: [
                { nombre: "Esterilización", precio: 280000 },
                { nombre: "Limpieza dental", precio: 150000 },
            ],
            subcategorias: [],
        },
        {
            nombre: "Especializada",
            servicios: [
                { nombre: "Dermatología", precio: 120000 },
                { nombre: "Cardiología", precio: 180000 },
            ],
            subcategorias: [],
        },
    ],
};

export function contarServicios(categoria) {
    let total = categoria.servicios.length;

    for (const subcategoria of categoria.subcategorias) {
        total += contarServicios(subcategoria);
    }

    return total;
}

export function listarCatalogo(categoria, nivel = 0) {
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

export function profundidad(categoria) {
    if (categoria.subcategorias.length === 0) {
        return 1;
    }

    let profundidadMaxima = 0;
    for (const subcategoria of categoria.subcategorias) {
        profundidadMaxima = Math.max(profundidadMaxima, profundidad(subcategoria));
    }

    return profundidadMaxima + 1;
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

    assert.equal(serviciosOriginales, 9);
    assert.equal(profundidadOriginal, 2);
    assert.equal(contarServicios(cirugias), 2);

    console.log(`Catálogo original: ${serviciosOriginales} servicios, ${profundidadOriginal} niveles.`);
    listarCatalogo(catalogo);

    especializada.subcategorias.push({
        nombre: "Oftalmología",
        servicios: [
            { nombre: "Examen oftalmológico", precio: 95000 },
        ],
        subcategorias: [],
    });

    const serviciosActualizados = contarServicios(catalogo);
    const profundidadActualizada = profundidad(catalogo);

    assert.equal(serviciosActualizados, 10);
    assert.equal(profundidad(especializada), 2);
    assert.equal(profundidadActualizada, 3);

    console.log(`\nCatálogo actualizado: ${serviciosActualizados} servicios, ${profundidadActualizada} niveles.`);
    listarCatalogo(catalogo);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    demostrarCatalogo();
}
