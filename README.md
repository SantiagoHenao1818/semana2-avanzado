# Patitas Veterinaria

## ¿De qué trata?

Este proyecto es una práctica de JavaScript basada en una clínica veterinaria. La idea es representar algunas situaciones del día a día —guardar las atenciones de las mascotas, organizar turnos y corregir cambios— usando estructuras de datos hechas con nodos enlazados.

El código está separado en clases pequeñas para poder probar cada estructura y ver cómo cambian sus referencias mientras se agregan, consultan o quitan elementos.

## ¿Qué se puede hacer?

- **Guardar historiales clínicos:** cada mascota tiene una lista enlazada con sus atenciones. Se pueden agregar atenciones, calcular cuántas tiene y cuál es el costo total, además de consultar la última vacunación registrada.
- **Generar reportes clínicos:** `src/reporte.js` muestra las atenciones, el total y la última vacunación de Lola, Toby y Mía.
- **Organizar turnos:** la cola atiende los turnos en el mismo orden en que llegaron (FIFO: primero en entrar, primero en salir).
- **Deshacer y rehacer cambios:** el editor usa pilas para registrar acciones de agregar o eliminar atenciones y permitir deshacerlas o volverlas a aplicar.
- **Simular la recepción:** `src/simulacion.js` prioriza urgencias, calcula esperas, guarda las atenciones terminadas y demuestra cómo corregir un registro equivocado con deshacer.
- **Explorar las estructuras:** las pruebas muestran ejemplos de recorridos, cambios en `cabeza` y `cola`, orden de atención y comportamiento cuando una estructura está vacía.
- **Recorrer nodos manualmente:** `pruebas/nodos.js` enlaza las atenciones de Lola, muestra el historial y calcula su costo sin usar arreglos ni índices.
- **Probar inserciones en listas:** `pruebas/lista.js` verifica inserciones al inicio y al final con listas vacías, de un nodo y de varios nodos.

## Estructuras de datos del proyecto

### Nodo y lista enlazada

Un nodo guarda un dato y una referencia al siguiente nodo. La lista enlazada usa esos nodos para conservar las atenciones de cada mascota. Permite agregar al inicio o al final, recorrer los elementos, buscar uno y eliminarlo.

### Cola de turnos

La cola conserva referencias al frente y al final. Los turnos nuevos se agregan al final y se atiende primero el que lleva más tiempo esperando.

### Pila y editor

La pila trabaja con la regla LIFO (último en entrar, primero en salir). El editor la usa para guardar las acciones que se pueden deshacer y mantiene otra pila para las acciones que se pueden rehacer.

## Cómo ejecutar las pruebas

Necesitas tener Node.js instalado. Desde la carpeta del proyecto, ejecuta:

```bash
node pruebas/pruebas.js
```

Este archivo muestra pruebas de la lista enlazada y del editor. Para probar la cola y comparar el tiempo de encolar y desencolar turnos frente a `Array.push()` y `Array.shift()`, ejecuta:

```bash
node pruebas/cola.js
```

Los tiempos del benchmark cambian según el equipo y la versión de Node.js.

Para cargar y mostrar los historiales clínicos de ejemplo, ejecuta:

```bash
node src/reporte.js
```

Para simular la mañana de recepción con urgencias prioritarias, tiempos de espera y registro de historiales, ejecuta:

```bash
node src/simulacion.js
```

Para verificar las seis situaciones de inserción al inicio y al final de una lista enlazada, ejecuta:

```bash
node pruebas/lista.js
```

Para recorrer manualmente los nodos de las atenciones de Lola y observar el efecto de perder un enlace, ejecuta:

```bash
node pruebas/nodos.js
```

## Estructura del Proyecto

```text
├── src/
│   ├── Nodo.js
│   ├── Cola.js
│   ├── ListaEnlazada.js
│   ├── Pila.js
│   ├── Editor.js
│   ├── RegistroClinico.js
│   ├── Recepcion.js
│   ├── reporte.js
│   └── simulacion.js
├── pruebas/
│   ├── lista.js
│   ├── nodos.js
│   ├── cola.js
│   └── pruebas.js
├── bitacora.md
└── README.md
```

En `src/` están las clases y estructuras principales; en `pruebas/`, los ejemplos ejecutables. La bitácora reúne diagramas, explicaciones de los enlaces y análisis de complejidad.
