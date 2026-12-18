# Patitas v1.0

Patitas es un motor de demostración para una clínica veterinaria. Reúne historiales clínicos enlazados, recepción con prioridad para urgencias, registro de turnos, deshacer/rehacer acciones y un catálogo jerárquico de servicios.

Está construido con Node.js y módulos CommonJS (`require`/`module.exports`). No necesita dependencias de terceros.

## Requisitos

- Node.js 18 o posterior.
- Git (opcional, para clonar el repositorio).

## Obtener y ejecutar

```bash
git clone https://github.com/SantiagoHenao1818/semana2-avanzado.git
cd semana2-avanzado
node demo.js
```

Los cambios v1.0 de este trabajo están en la copia local y no se han enviado al remoto; el comando de clonado mostrará esta versión cuando se publique. En la copia actual puedes ejecutar los comandos siguientes desde la raíz del proyecto.

La demostración presenta, en cinco secciones:

1. El catálogo y su jerarquía.
2. La simulación de la mañana con urgencias prioritarias y tiempos de espera.
3. La corrección de un registro equivocado mediante deshacer y rehacer.
4. Los historiales finales de las mascotas atendidas.
5. La búsqueda de un servicio, su ruta y el precio de un paquete.

Para ejecutar las pruebas automatizadas:

```bash
node pruebas/todo.js
```

Cada caso imprime `OK` o `FALLA`; si una prueba falla, el proceso termina con código distinto de cero. Las pruebas incluyen estructuras vacías, prioridad de recepción, secuencia de deshacer/rehacer, el catálogo y el desbordamiento de pila al recorrer recursivamente 100.000 nodos.

También se pueden ejecutar las pruebas detalladas de cada práctica:

```bash
node pruebas/lista.js
node pruebas/cola.js
node pruebas/pruebas.js
node pruebas/nodos.js
```

## Organización

```text
├── demo.js
├── src/
│   ├── estructuras/
│   │   ├── Nodo.js
│   │   ├── ListaEnlazada.js
│   │   ├── Cola.js
│   │   └── Pila.js
│   ├── dominio/
│   │   ├── RegistroClinico.js
│   │   ├── Recepcion.js
│   │   ├── Editor.js
│   │   └── catalogo.js
│   ├── reporte.js
│   └── simulacion.js
├── pruebas/
│   ├── todo.js
│   ├── lista.js
│   ├── cola.js
│   ├── nodos.js
│   └── pruebas.js
├── bitacora.md
└── README.md
```

## Estructuras y responsabilidades

- **Nodo:** contiene un dato y la referencia al nodo siguiente.
- **Lista enlazada:** conserva los historiales por mascota; soporta inserción, recorrido, búsqueda, inserción después de una coincidencia, eliminación y operaciones recursivas.
- **Cola:** mantiene el orden FIFO de los turnos.
- **Pila:** mantiene el orden LIFO de las acciones del editor.
- **Registro clínico:** indexa una lista enlazada por mascota.
- **Recepción:** utiliza una cola de urgencias y otra de consultas generales; llama primero a una urgencia.
- **Editor:** guarda acciones en pilas de deshacer y rehacer. Una acción nueva descarta la pila de rehacer.
- **Catálogo:** árbol de categorías y servicios recorrido recursivamente para búsquedas, rutas, paquetes y filtros por precio.

## Complejidades

`n` es la cantidad de nodos o servicios, `h` la profundidad máxima del árbol, `k` la cantidad de resultados de un filtro y `r` la cantidad de acciones descartadas al vaciar rehacer. La memoria auxiliar no incluye los datos que la estructura ya almacena.

| Estructura | Operación | Tiempo | Memoria auxiliar |
|---|---|---:|---:|
| `Nodo` | Crear nodo / leer dato y enlace | O(1) | O(1) |
| `ListaEnlazada` | Agregar al inicio o al final | O(1) | O(1) |
| `ListaEnlazada` | Tamaño almacenado, comprobar vacío | O(1) | O(1) |
| `ListaEnlazada` | Buscar, insertar después, eliminar | O(n) | O(1) |
| `ListaEnlazada` | Recorrer, convertir a arreglo | O(n) | O(1) para recorrer; O(n) para arreglo |
| `ListaEnlazada` | Tamaño/costo/búsqueda recursivos, imprimir al revés | O(n) | O(n) por pila de llamadas |
| `Cola` | Encolar, desencolar, ver frente, vacío, tamaño | O(1) | O(1) por operación |
| `Pila` | Apilar, desapilar, ver tope, vacío, tamaño | O(1) | O(1) por operación |
| `RegistroClinico` | Registrar una atención al final | O(1) promedio | O(1) auxiliar |
| `RegistroClinico` | Resumen y última vacunación | O(n) | O(1) auxiliar |
| `Recepcion` | Registrar llegada, llamar siguiente, vacío | O(1) | O(1) auxiliar |
| `Editor` | Agregar una atención | O(1 + r) por el vaciado de rehacer | O(1) por acción eliminada |
| `Editor` | Eliminar, deshacer o rehacer | O(n) en el peor caso | O(1) auxiliar, además de la acción guardada |
| Catálogo recursivo | Buscar, contar, calcular profundidad, listar, sumar paquete | O(n) | O(h) por pila de llamadas |
| Catálogo recursivo | Filtrar servicios por rango | O(n) | O(h + k), incluye los resultados |
| Catálogo recursivo | Crear ruta de servicio | O(n) | O(h) para la ruta y la pila |

La lista enlazada permite insertar en sus extremos en tiempo constante porque conserva referencias a `cabeza` y `cola`. Buscar o eliminar requiere recorrer nodos. Las funciones recursivas de lista y catálogo consumen pila proporcional a la profundidad del recorrido; una lista extremadamente larga puede exceder el límite de llamadas de JavaScript. Por eso se prefiere la versión iterativa para historiales grandes.

## Continuar el desarrollo

Las clases se exportan como objetos CommonJS. Ejemplo:

```javascript
const { ListaEnlazada } = require("./src/estructuras/ListaEnlazada.js");
const { RegistroClinico } = require("./src/dominio/RegistroClinico.js");
```

La bitácora [`bitacora.md`](./bitacora.md) reúne diagramas de referencias, cálculos manuales, trazas, casos borde y decisiones de complejidad de los MiniRetos.
