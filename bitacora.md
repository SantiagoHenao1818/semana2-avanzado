# Bitácora de Análisis: Comportamiento ante la Ruptura de Enlaces en una Lista Enlazada

**Proyecto:** Algoritmos con Estructuras de Nodos (JavaScript)  

## Historial de Lola con nodos enlazados manualmente

Cada `Nodo` guarda una atención en `dato` y una referencia `siguiente`, que inicia en `null`. En `pruebas/nodos.js` se crean tres nodos para Lola, una gata de 4 años, y se enlazan directamente en orden cronológico:

```text
cabeza
  |
  v
[02/02 Vacunación | Dra. Ríos | $85.000]
  ──siguiente──> [15/03 Control de peso | Dr. Gómez | $40.000]
  ──siguiente──> [20/05 Limpieza dental | Dra. Ríos | $150.000]
  ──siguiente──> null
```

El primer ciclo `while (actual !== null)` imprime las tres atenciones y avanza con `actual = actual.siguiente`. Un segundo recorrido suma sus costos y muestra **$275.000**. Ninguno de los recorridos usa índices ni arreglos.

Después, la prueba asigna `null` a `nodo1.siguiente` y recorre otra vez desde `cabeza`:

```text
cabeza
  |
  v
[Vacunación] ──siguiente──> null

[Control de peso] ──> [Limpieza dental] ──> null
```

El recorrido desde `cabeza` ahora solo alcanza la vacunación: el ciclo termina al encontrar `null` y ya no puede seguir hacia los otros nodos. Las referencias `nodo2` y `nodo3` todavía existen en la prueba; quedaron desconectadas de la cadena que empieza en `cabeza`, no desaparecieron.

================================================================================
1. NODO BASE & RUPTURA DE ENLACE
================================================================================
Normal:
  [n1: Vacunación $85k] ──► [n2: Control peso $40k] ──► [n3: Limpieza $150k] ──► null
  (while recorre todo -> Total: 275,000)

Ruptura (n1.siguiente = null):
  [n1: Vacunación $85k] ──► null      [n2: Control peso $40k] ──► [n3: Limpieza $150k] ──► null
  (while para en n1)                   (nodos huérfanos / inaccesibles desde n1)

================================================================================
2. LISTA ENLAZADA & OPERACIONES SIN ROMPER CADENA
================================================================================
  cabeza                                                              cola
    │                                                                   │
    ▼                                                                   ▼
  [Nodo A] ──► [Nodo B (objetivo)] ──► [Nodo Nuevo (insertarDespuesDe)] ──► [Nodo C] ──► null
  tamanio = 4

  Operaciones:
- agregar_inicio / agregar_final -> O(1) con cabeza y cola
- buscar(condicion)              -> recorre con while desde cabeza
- insertarDespuesDe(...)         -> enlaza nuevo nodo sin perder lo siguiente
- eliminar(condicion)            -> reacomoda enlaces (vacía, 1 nodo, cabeza, cola, no existe)

================================================================================
3. REGISTRO CLÍNICO (PATITAS v0.1) — UN HISTORIAL POR MASCOTA
================================================================================
  RegistroClinico
   ├── "Lola" (3 atenciones | $275.000)
   │     cabeza                                                        cola
   │       ▼                                                             ▼
   │     [Vacunación anual] ──► [Control de peso] ──► [Limpieza dental] ──► null
   │
   ├── "Toby" (3 atenciones | $265.000)
   │     cabeza                                                         cola
   │       ▼                                                              ▼
   │     [Vacunación rabia] ──► [Consulta general] ──► [Vacunación refuerzo] ──► null
   │
   └── "Mía" (2 atenciones | $280.000)
         cabeza                                       cola
           ▼                                            ▼
         [Examen de sangre] ──► [Vacunación anual] ──► null


## 1. Contexto Inicial
La estructura base consta de tres nodos enlazados secuencialmente:
- `n1` (Vacunación anual - 85,000) $\rightarrow$ apunta a `n2`
- `n2` (Control de peso - 40,000) $\rightarrow$ apunta a `n3`
- `n3` (Limpieza dental - 150,000) $\rightarrow$ apunta a `null` (fin de la lista)

El flujo normal del ciclo `while` permite que el puntero viajero visite los tres nodos de manera consecutiva, acumulando un costo total de **275,000**.

---

## 2. Escenario de Prueba: Ruptura Intencional de un Enlace
Para evaluar la tolerancia y el comportamiento dinámico de los nodos, se simula la pérdida de un enlace a mitad del recorrido mediante la siguiente instrucción:

```javascript
n1.siguiente = null;
```

## ¿Qué pasa con los nodos que se pierden?

Si rompes el puente (por ejemplo, haciendo que `n1` apunte a `null` de golpe), los nodos que venían después (`n2` y `n3`) **no desaparecen de la computadora de un segundo a otro**, pero **se quedan totalmente encerrados y ya no podemos llegar a ellos**.

Para entenderlo fácil: a diferencia de las listas normales donde puedes buscar por un número de posición (como el `[0]` o `[1]`), aquí no hay atajos. La única forma de avanzar es ir de nodo en nodo, siguiendo la pista del `.siguiente` desde el principio. 

Si cortas esa cadena en el primer eslabón, pierdes el rastro hacia adelante. Los nodos siguientes quedan como "huérfanos" o abandonados: la información sigue existiendo en la memoria, pero para tu programa es como si no existieran. El ciclo `while` se detiene antes de tiempo y por eso el resultado final sale incompleto (en este caso, solo te suma el primer valor).

# Reporte de Desarrollo: Clase `ListaEnlazada` con `Nodo`

## 1. Organización de Archivos
Para mantener el código ordenado y separado por responsabilidades, el proyecto se dividió en:
- **`nodo.js`**: Contiene únicamente la clase `Nodo` con `this.dato` y `this.siguiente`.
- **`listaEnlazada.js`**: Importa `Nodo` y encapsula la estructura completa con `this.cabeza`, `this.cola` y `this.tamanio`.
- **`prueba.js` (o `index.js`)**: Archivo encargado de instanciar la lista, agregar datos y mostrar los resultados en consola.

---

## 2. Propiedades de `ListaEnlazada`
- **`cabeza`**: Apunta al primer nodo de la lista (`null` al iniciar).
- **`cola`**: Apunta al último nodo de la lista (`null` al iniciar), evitando tener que recorrer toda la lista con ciclos para insertar al final.
- **`tamanio`**: Lleva el conteo de nodos ingresados (`0` al iniciar).
- **`agregar_inicio(dato)`**: Inserta un nodo al principio en $O(1)$. Si la lista está vacía, `cabeza` y `cola` apuntan al nuevo nodo.
- **`agregar_final(dato)`**: Inserta un nodo al final en $O(1)$ usando `this.cola` directamente, sin ciclos `while`.
---

## 3. Métodos Implementados (Sin Ciclos)

### `agregar_inicio(dato)`
- Crea un `newNodo` con el dato recibido.
- Si la lista está vacía (`this.cabeza === null`), asigna `newNodo` tanto a `cabeza` como a `cola`.
- Si ya hay nodos, conecta `newNodo.siguiente` hacia la `cabeza` actual y actualiza `this.cabeza` al nuevo nodo.
- Aumenta `this.tamanio++` sin usar ciclos `while`.

### `agregar_final(dato)`
- Crea un `newNodo` con el dato recibido.
- Si la lista está vacía (`this.cabeza === null`), asigna `newNodo` a `cabeza` y `cola`, suma `tamanio` y termina.
- Si ya hay nodos, usa `this.cola` directamente (`this.cola.siguiente = newNodo` y `this.cola = newNodo`) para engancharlo al final sin tener que recorrer toda la lista con un `while`.
- Aumenta `this.tamanio++`.

---
# Corregir el historial sin romper la cadena

## Diseño previo: referencias al eliminar nodos

En cada dibujo se elimina el primer nodo que cumple la condición. En los casos intermedio y cola, `anterior` conserva el nodo previo a `actual` para reconectar la cadena.

**Eliminar la cabeza (`actual = A`)**

Antes:

```text
cabeza                         cola
  |                              |
  v                              v
[A] ──siguiente──> [B] ──siguiente──> [C] ──siguiente──> null
 actual
```

Después de mover `cabeza` a `actual.siguiente`:

```text
cabeza                 cola
  |                      |
  v                      v
[B] ──siguiente──> [C] ──siguiente──> null
```

**Eliminar un nodo intermedio (`actual = B`)**

Antes:

```text
cabeza                                      cola
  |                                           |
  v                                           v
[A] ──siguiente──> [B] ──siguiente──> [C] ──siguiente──> null
        anterior       actual
```

Después de asignar `anterior.siguiente = actual.siguiente`:

```text
cabeza                         cola
  |                              |
  v                              v
[A] ──siguiente────────────────> [C] ──siguiente──> null
```

**Eliminar la cola (`actual = C`)**

Antes:

```text
cabeza                                      cola
  |                                           |
  v                                           v
[A] ──siguiente──> [B] ──siguiente──> [C] ──siguiente──> null
                            anterior       actual
```

Después de asignar `anterior.siguiente = null` y `cola = anterior`:

```text
cabeza                 cola
  |                      |
  v                      v
[A] ──siguiente──> [B] ──siguiente──> null
```

La cola requiere un recorrido desde `cabeza`: en una lista simplemente enlazada solo se conoce el nodo siguiente, por lo que no se puede avanzar desde `cola` hasta su nodo anterior. Al buscar la cola también se debe conservar `anterior` para actualizar su enlace y la referencia `cola`.

## Complejidad de búsqueda, inserción y eliminación

Suponiendo que evaluar `condicion` toma O(1):

| Operación | Tiempo | Espacio auxiliar | Motivo |
|---|---:|---:|---|
| `buscar(condicion)` | O(n) | O(1) | Puede revisar cada nodo hasta encontrar el primero que cumple la condición. |
| `insertarDespuesDe(condicion, dato)` | O(n) | O(1) | Busca el primer nodo coincidente y luego cambia un número fijo de enlaces; la búsqueda domina el peor caso. |
| `eliminar(condicion)` | O(n) | O(1) | Recorre con `anterior` y `actual`; borrar la cabeza es O(1), pero encontrar y desconectar otro nodo puede requerir recorrer la lista. |

## Métodos implementados en `ListaEnlazada`

- **`buscar(condicion)`**: Recorre desde `cabeza` con un `while` y devuelve el dato que cumpla la condición. Si no aparece nada, retorna `null`.
- **`insertarDespuesDe(condicion, dato)`**: Busca el nodo que cumpla la condición e inserta el nuevo nodo justo después sin cortar lo que sigue. Si se inserta después de la `cola`, actualiza `cola` y suma `1` al `tamanio`.
- **`eliminar(condicion)`**: Borra el primer nodo que cumpla la condición, devuelve su dato o `null` si no existe y actualiza `cabeza`, `cola` y `tamanio`.

---

## Casos borde probados

1. **Lista vacía**: Intentar eliminar cuando no hay nodos; no falla y deja `cabeza` y `cola` en `null` con `tamanio` en `0`.
2. **Único nodo**: Eliminar el único elemento deja la lista vacía (`cabeza: null`, `cola: null`, `tamanio: 0`).
3. **Eliminar la cabeza**: Mueve `cabeza` al siguiente nodo y resta `1` al `tamanio`.
4. **Eliminar un nodo intermedio**: El nodo anterior enlaza directamente al siguiente del nodo eliminado.
5. **Eliminar la cola**: Reasigna `cola` al nodo anterior, deja `cola.siguiente` en `null` y resta `1` al `tamanio`.
6. **Elemento que no existe**: Devuelve `null` y no modifica enlaces ni `tamanio`.
7. **Insertar después de la cola**: El nodo nuevo pasa a ser `cola` y su `.siguiente` queda en `null`.

---

## Verificación después de cada prueba

En cada caso se revisaron en consola `lista.cabeza`, `lista.cola` y `lista.tamanio` para confirmar que la cadena siguiera bien conectada y los valores cuadraran.


# MiniReto 4: Patitas v0.1 - Historiales Completos

## 1. `RegistroClinico` por Mascota
Cada mascota tiene su propia `ListaEnlazada` donde se van guardando sus atenciones (`motivo` y `costo`) sin usar arreglos ni índices. Al recorrer la lista con un `while` desde `cabeza`, se calcula:
- **Lola**: 3 atenciones — Costo total: **$275.000**.
- **Toby**: 3 atenciones — Costo total: **$265.000**.
- **Mía**: 2 atenciones — Costo total: **$280.000**.

---

## 2. Última Vacunación con `buscar` (Sin Índices)
Para consultar la última vacunación sin depender de índices de arreglo (`[0]`, `[length - 1]`), se recorre la lista enlazada de la mascota evaluando la condición sobre cada nodo (`motivo` relacionado con vacunación), quedándose con la última coincidencia encontrada mediante referencias `.siguiente`.

---

```javascript
import { ListaEnlazada } from "./ListaEnlazada.js";

export class RegistroClinico {
    constructor() {
        this.historiales = {};
    }

    agregarAtencion(mascota, atencion) {
        if (!this.historiales[mascota]) {
            this.historiales[mascota] = new ListaEnlazada();
        }
        this.historiales[mascota].agregar_final(atencion);
    }

    resumenMascota(mascota) {
        const lista = this.historiales[mascota];
        if (!lista) return { atenciones: 0, costoTotal: 0 };

        let actual = lista.cabeza;
        let atenciones = 0;
        let costoTotal = 0;

        while (actual !== null) {
            atenciones++;
            costoTotal += actual.dato.costo;
            actual = actual.siguiente;
        }

        return { atenciones, costoTotal };
    }

    ultimaVacunacion(mascota) {
        const lista = this.historiales[mascota];
        if (!lista) return null;

        let actual = lista.cabeza;
        let ultima = null;

        while (actual !== null) {
            if (actual.dato.motivo.toLowerCase().includes("vacun")) {
                ultima = actual.dato;
            }
            actual = actual.siguiente;
        }

        return ultima;
    }
}
```

---

# Cambios de referencias y complejidad

En los diagramas, `N` representa el nodo nuevo. `siguiente` es la referencia que conecta cada nodo con el próximo y el último nodo siempre apunta a `null`.

## Agregar al inicio: `agregarAlInicio(dato)`

El método crea un nodo y lo conecta antes de la cabeza actual. Si la lista estaba vacía, el nuevo nodo queda siendo a la vez la `cabeza` y la `cola`.

**Lista vacía**

Antes:

```text
cabeza = null
cola   = null
```

Después:

```text
cabeza, cola
     |
     v
   [N] ──siguiente──> null
```

**Un nodo**

Antes:

```text
cabeza, cola
     |
     v
   [A] ──siguiente──> null
```

Después de agregar `N` al inicio:

```text
cabeza                  cola
   |                      |
   v                      v
 [N] ──siguiente──> [A] ──siguiente──> null
```

**Varios nodos**

Antes:

```text
cabeza                                      cola
   |                                          |
   v                                          v
 [A] ──siguiente──> [B] ──siguiente──> [C] ──siguiente──> null
```

Después de agregar `N` al inicio:

```text
cabeza                                                  cola
   |                                                      |
   v                                                      v
 [N] ──siguiente──> [A] ──siguiente──> [B] ──siguiente──> [C] ──siguiente──> null
```

La `cola` no cambia cuando la lista ya tenía nodos; solo cambia `cabeza`.

## Agregar al final: `agregarAlFinal(dato)`

El método usa directamente `cola` para enlazar el nodo nuevo, sin recorrer la lista. Si estaba vacía, `cabeza` y `cola` apuntan al mismo nodo nuevo.

**Lista vacía**

Antes:

```text
cabeza = null
cola   = null
```

Después:

```text
cabeza, cola
     |
     v
   [N] ──siguiente──> null
```

**Un nodo**

Antes:

```text
cabeza, cola
     |
     v
   [A] ──siguiente──> null
```

Después de agregar `N` al final:

```text
cabeza                  cola
   |                      |
   v                      v
 [A] ──siguiente──> [N] ──siguiente──> null
```

**Varios nodos**

Antes:

```text
cabeza                                      cola
   |                                          |
   v                                          v
 [A] ──siguiente──> [B] ──siguiente──> [C] ──siguiente──> null
```

Después de agregar `N` al final:

```text
cabeza                                                  cola
   |                                                      |
   v                                                      v
 [A] ──siguiente──> [B] ──siguiente──> [C] ──siguiente──> [N] ──siguiente──> null
```

La `cabeza` no cambia cuando la lista ya tenía nodos; el enlace que era `null` en la antigua `cola` pasa a apuntar al nuevo nodo y `cola` se actualiza.

## Complejidad temporal y espacial

Sea `n` la cantidad de nodos. El espacio auxiliar no incluye el almacenamiento de los nodos ya existentes ni la memoria que pudiera usar el `callback`.

| Método | Complejidad temporal | Complejidad espacial | Motivo |
|---|---:|---:|---|
| `agregarAlInicio(dato)` | O(1) | O(1) | Crea un nodo y actualiza un número fijo de referencias y el tamaño. |
| `agregarAlFinal(dato)` | O(1) | O(1) | Usa `cola` directamente; no recorre los `n` nodos. |
| `recorrer(callback)` | O(n) | O(1) | Visita cada nodo una vez y mantiene solo la referencia `actual`. |
| `aArreglo()` | O(n) | O(n) | Recorre los nodos y construye un arreglo con los `n` datos. |
| `estaVacia()` | O(1) | O(1) | Comprueba si `cabeza` es `null`. |
| `obtenerTamanio()` | O(1) | O(1) | Devuelve el contador `tamanio`, que se mantiene actualizado. |

`agregar_inicio(dato)` y `agregar_final(dato)` son los métodos internos llamados por `agregarAlInicio(dato)` y `agregarAlFinal(dato)`, respectivamente; por eso los alias públicos tienen la misma complejidad.

## Comparación: lista enlazada y arreglo

Las complejidades son temporales. En la lista enlazada se considera que ya se conservan las referencias `cabeza` y `cola`; para acceder a `k`, la búsqueda de la posición comienza en `cabeza`.

| Operación | Lista enlazada | Arreglo |
|---|---:|---:|
| Agregar al final | O(1), usando `cola` | O(1) amortizado con `push`; O(n) si necesita redimensionarse |
| Agregar al inicio | O(1), actualizando `cabeza` | O(n), porque `unshift` desplaza los elementos |
| Acceder a la atención número `k` | O(n) en el peor caso, recorriendo desde `cabeza` | O(1), usando el índice |
| Buscar por condición | O(n), recorriendo nodos | O(n), revisando elementos |
| Eliminar la primera atención | O(1), avanzando `cabeza` | O(n), porque `shift` desplaza los elementos restantes |

La lista enlazada resulta conveniente para agregar al inicio y eliminar la primera atención porque solo cambia referencias. El arreglo facilita el acceso directo por índice; en cambio, insertar o eliminar al inicio requiere desplazar sus otros elementos.

---

# Cola de turnos veterinarios (FIFO)

La cola enlazada mantiene referencias al primer turno (`frente`) y al último (`final`). Cada nodo enlaza al siguiente mediante `siguiente`; el último apunta a `null`.

## Cambios de referencias

**Encolar a Lola**

```text
frente, final
      |
      v
  [Lola] ──siguiente──> null
```

Al estar vacía, tanto `frente` como `final` apuntan al único nodo.

**Encolar a Toby**

```text
frente                         final
   |                              |
   v                              v
[Lola] ──siguiente──> [Toby] ──siguiente──> null
```

El antiguo nodo final (Lola) enlaza al nuevo; `final` avanza a Toby.

**Encolar a Mía**

```text
frente                                          final
   |                                               |
   v                                               v
[Lola] ──siguiente──> [Toby] ──siguiente──> [Mía] ──siguiente──> null
```

**Desencolar una vez**

Se devuelve Lola y `frente` avanza a Toby. `final` sigue apuntando a Mía.

```text
frente                            final
   |                                 |
   v                                 v
[Toby] ──siguiente──> [Mía] ──siguiente──> null
```

## Complejidad temporal y espacial

Sea `n` la cantidad de elementos. El espacio auxiliar por operación no cuenta los elementos que la estructura ya almacena.

| Estructura / método | Tiempo | Espacio auxiliar | Explicación |
|---|---:|---:|---|
| `Cola.encolar(dato)` | O(1) | O(1) por operación | Crea un nodo y modifica `final.siguiente`, `final` y `cantidad`; no recorre la cola. El almacenamiento total de `n` nodos es O(n). |
| `Cola.desencolar()` | O(1) | O(1) | Devuelve el dato del frente y mueve la referencia `frente` a `frente.siguiente`. Si era el último, también pone `final` en `null`. |
| `Cola.verFrente()` | O(1) | O(1) | Lee el dato del nodo apuntado por `frente`. |
| `Cola.estaVacia()` | O(1) | O(1) | Comprueba si `frente` es `null`. |
| `Cola.tamanio()` | O(1) | O(1) | Devuelve el contador `cantidad`. |
| `Array.push(dato)` | O(1) amortizado; O(n) en una expansión | O(1) amortizado | Añade al final. Si debe ampliar el almacenamiento interno, puede copiar elementos; ese costo se distribuye entre muchas inserciones. El arreglo almacena n elementos en O(n) espacio. |
| `Array.shift()` | O(n) | O(1) auxiliar | Quita el primer elemento y desplaza/reindexa los elementos restantes para mantener el orden y los índices del arreglo. |

`desencolar()` es O(1) porque el frente ya está guardado en una referencia: se cambia un número fijo de enlaces y no importa cuántos nodos haya detrás. En cambio, `shift()` debe actualizar las posiciones posteriores al primer elemento; por eso una extracción puede tomar O(n). Repetir `shift()` n veces puede requerir O(n²) trabajo en total, mientras que desencolar n veces de la lista enlazada requiere O(n).

## Medición con 100.000 turnos

Prueba ejecutada con `node pruebas/cola.js`, midiendo en cada caso 100.000 encolados/inserciones y 100.000 desencolados/extracciones:

```text
Cola enlazada (100.000 encolar + desencolar): 4.031ms
Array push + shift (100.000 encolar + desencolar): 578.644ms
```

Son los tiempos de una ejecución concreta y pueden variar según el equipo y la versión de Node.js. El contraste concuerda con las complejidades: la cola enlazada realiza operaciones constantes; el arreglo con `shift()` realiza trabajo proporcional al número de elementos por extracción.

## Simulación del sábado: cálculo manual previo al programa

Cada atención dura 20 minutos. Se anotan las llegadas antes de llamar al siguiente paciente cuando coinciden con la hora en que se libera el consultorio. Las urgencias esperan en su propia cola y tienen prioridad sobre las consultas generales; dentro de cada tipo se respeta el orden de llegada.

| Orden de atención | Mascota | Tipo | Llegada | Inicio de atención | Espera |
|---:|---|---|---:|---:|---:|
| 1 | Toby | General | 8:00 | 8:00 | 0 min |
| 2 | Luna | Urgencia | 8:10 | 8:20 | 10 min |
| 3 | Kira | Urgencia | 8:25 | 8:40 | 15 min |
| 4 | Rocky | Urgencia | 9:00 | 9:00 | 0 min |
| 5 | Max | General | 8:05 | 9:20 | 75 min |
| 6 | Simón | General | 8:20 | 9:40 | 80 min |
| 7 | Nala | General | 8:40 | 10:00 | 80 min |

Al terminar Toby a las 8:20, Luna ya espera como urgencia y se atiende antes que Max. A las 8:40, Kira ya llegó y pasa antes que las consultas generales. A las 9:00 llega Rocky justo cuando termina Kira: Rocky se registra antes de llamar al siguiente y, por ser urgencia, pasa antes que Max, Simón y Nala.

**Promedios manuales**

- Urgencias: `(10 + 15 + 0) / 3 = 8,33 minutos`.
- Generales: `(0 + 75 + 80 + 80) / 4 = 58,75 minutos`.

## Comparación con la simulación

La salida de `node src/simulacion.js` coincide con el orden, las horas de inicio y los promedios calculados a mano. No hubo discrepancias, por lo que no se requirió una corrección:

```text
Toby  08:00 (espera 0 min)
Luna  08:20 (espera 10 min)
Kira  08:40 (espera 15 min)
Rocky 09:00 (espera 0 min)
Max   09:20 (espera 75 min)
Simón 09:40 (espera 80 min)
Nala  10:00 (espera 80 min)

Espera promedio de urgencias: 8,33 min
Espera promedio de generales: 58,75 min
```

## Pila (LIFO) y Sistema Deshacer / Rehacer (`Editor`)

### Justificación de `Pila` (Nodos + `tope` en $O(1)$ vs Arreglo)
Se eligió construir `Pila` con `Nodo` y una referencia `tope` en lugar de un arreglo porque:
- **`apilar(dato)` y `desapilar()` son $O(1)$ garantizado** en tiempo y $O(1)$ de espacio adicional por operación: solo crean o reasignan punteros en `this.tope`, sin depender de reasignaciones de capacidad ni desplazamientos de elementos.
- **`verTope()`, `estaVacia()` y `tamanio()` también son $O(1)$**, ya que acceden directamente a `this.tope` o al contador interno.
- Reutiliza directamente la pieza mínima del proyecto (`Nodo`), manteniendo coherencia con `ListaEnlazada` y `Cola`.

### Traza de los 8 pasos (Mascota: Lola)

| Paso | Acción | Historial de Lola | `pilaDeshacer` (tope $\rightarrow$ fondo) | `pilaRehacer` (tope $\rightarrow$ fondo) | Observación |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | `agregar A` | `["A"]` | `["AGREGAR A"]` | `[]` | Se registra A y entra a deshacer. |
| **2** | `agregar B` | `["A", "B"]` | `["AGREGAR B", "AGREGAR A"]` | `[]` | Se registra B; queda en el tope de deshacer. |
| **3** | `eliminar A` | `["B"]` | `["ELIMINAR A", "AGREGAR B", "AGREGAR A"]` | `[]` | Se elimina A y queda `ELIMINAR A` en el tope. |
| **4** | `deshacer` | `["A", "B"]` | `["AGREGAR B", "AGREGAR A"]` | `["ELIMINAR A"]` | Revierte `eliminar A` en su posición original y pasa la acción a rehacer. |
| **5** | `deshacer` | `["A"]` | `["AGREGAR A"]` | `["AGREGAR B", "ELIMINAR A"]` | Revierte `agregar B` (quita B) y apila `AGREGAR B` en rehacer. |
| **6** | `rehacer` | `["A", "B"]` | `["AGREGAR B", "AGREGAR A"]` | `["ELIMINAR A"]` | Reaplica `agregar B` (vuelve B) y lo devuelve a deshacer. |
| **7** | `agregar C` | `["A", "B", "C"]` | `["AGREGAR C", "AGREGAR B", "AGREGAR A"]` | `[]` | Acción nueva: entra `AGREGAR C` y se vacía `pilaRehacer`. |
| **8** | `rehacer` | `["A", "B", "C"]` | `["AGREGAR C", "AGREGAR B", "AGREGAR A"]` | `[]` | `pilaRehacer` está vacía: retorna `false` y no altera el historial. |

## Integración del motor Patitas v0.2

Cuando termina una consulta, `simulacion.js` registra la atención en el historial correcto usando `Editor.agregar`. El programa comprueba que las siete atenciones queden asociadas a sus mascotas.

En la primera atención se simula el error de guardar a Toby en el historial de Max. Al detectar que la mascota registrada no coincide con el turno, `Editor.deshacer()` retira esa atención de Max. Luego se guarda correctamente en Toby. La llegada real de Max se registra al terminar su propia consulta.

Al finalizar, la sala queda vacía. Una llamada adicional a `Recepcion.llamarSiguiente()` muestra un mensaje y devuelve `null`, sin producir una excepción.

### Estructuras, principios y complejidad

`n` representa la cantidad de elementos; `r`, las acciones que haya que descartar de la pila de rehacer. Las complejidades de `Editor` incluyen el trabajo sobre la lista enlazada y el vaciado de rehacer al crear una acción nueva.

| Estructura | Principio | Uso en Patitas | Complejidad de operaciones principales |
|---|---|---|---|
| `Nodo` | Referencia secuencial | Guarda un dato y el enlace al siguiente nodo. | Crear y acceder a sus referencias: O(1). |
| `ListaEnlazada` | Secuencial | Almacena las atenciones de cada mascota. | Agregar al inicio/final: O(1); buscar, insertar después, eliminar, recorrer y acceder a la posición k: O(n). |
| `Cola` | FIFO | Mantiene los turnos pendientes. | Encolar, desencolar, ver el frente, comprobar vacío y tamaño: O(1). |
| `Pila` | LIFO | Conserva las acciones para deshacer y rehacer. | Apilar, desapilar, ver tope, comprobar vacío y tamaño: O(1). |
| `RegistroClinico` | Secuencial por mascota | Asocia cada mascota con su lista de atenciones. | Registrar al final: O(1); calcular resumen o buscar vacunación: O(n). |
| `Recepcion` | FIFO con prioridad | Usa una cola de urgencias y otra de generales; llama primero a urgencias. | Registrar llegada, llamar siguiente y comprobar sala vacía: O(1). |
| `Editor` | LIFO + lista secuencial | Registra cambios y los revierte o reaplica sobre historiales. | Agregar: O(1), o O(r) al vaciar rehacer; eliminar: O(n + r); deshacer/rehacer: O(n) en el peor caso. |

## Diseño previo: catálogo recursivo de servicios

El catálogo de ejemplo tiene un nodo raíz llamado `Patitas`, cuatro categorías y nueve servicios en total. Cada categoría contiene `nombre`, `servicios` y `subcategorias`; cada servicio contiene `nombre` y `precio`. `Cirugías` contiene la subcategoría `Esterilización`, que incluye `Gata` y `Perro`. La profundidad inicial de la raíz es 3 niveles. Al agregar `Oftalmología` bajo `Especializada`, el conteo sube a 10; la profundidad de `Especializada` pasa de 1 a 2 y la profundidad máxima de la raíz permanece en 3 por la rama de Cirugías.

### `contarServicios(categoria)`

- **Caso base:** si la categoría no tiene subcategorías, devuelve la cantidad de servicios que contiene.
- **Reducción:** para cada subcategoría, llama a `contarServicios` con ese nodo hijo, que representa un árbol más pequeño.
- **Combinación:** suma los servicios de la categoría actual y los resultados de todas las llamadas recursivas.

### `listarCatalogo(categoria, nivel)`

- **Caso base:** si no hay subcategorías, imprime la categoría y sus servicios con el nivel de sangría actual y termina.
- **Reducción:** para cada subcategoría, llama a `listarCatalogo` con esa hija y `nivel + 1`.
- **Combinación:** imprime primero la categoría y sus servicios con `" ".repeat(nivel * 2)`; luego las llamadas imprimen, en orden, cada rama con mayor sangría.

### `profundidad(categoria)`

- **Caso base:** si no hay subcategorías, devuelve `1`, el nivel de la categoría actual.
- **Reducción:** calcula recursivamente la profundidad de cada subcategoría.
- **Combinación:** devuelve `1 +` la profundidad máxima entre las subcategorías.

### Traza previa de `contarServicios` sobre `Cirugías`

En el catálogo inicial, `Cirugías` no tiene servicios propios y contiene una subcategoría:

```text
contarServicios(Cirugías)
  servicios propios = 0
  └─ contarServicios(Esterilización)
       servicios propios = 2 (Gata y Perro)
       subcategorías = []
       retorna 2                 <- caso base
  combina: 0 + 2
  retorna 2
```

### Diseño recursivo de búsqueda, rutas, paquetes y rangos

**`buscarServicio(categoria, nombre)`**

- **Caso base:** al revisar una categoría, si un servicio coincide, retorna ese objeto inmediatamente. Si no quedan subcategorías, retorna `null`.
- **Reducción:** llama a la misma función sobre cada subcategoría.
- **Combinación:** cada resultado no nulo se retorna de inmediato; si todas las ramas devuelven `null`, la búsqueda devuelve `null`. Esto evita visitar ramas posteriores después de encontrar el servicio.

**`rutaDeServicio(categoria, nombre)`**

- **Caso base:** si el servicio está en la categoría actual, retorna `[categoria.nombre, servicio.nombre]`; si no se encuentra en ninguna rama, retorna `null`.
- **Reducción:** busca recursivamente en cada subcategoría.
- **Combinación:** al recibir una ruta no nula, antepone el nombre de la categoría actual. Así se construye la ruta desde la raíz sin modificar el arreglo de la rama.

**`precioPaquete(categoria)` y `sumarServicios(categoria)`**

- **Caso base:** una categoría sin subcategorías aporta la suma de sus precios propios; una categoría vacía aporta cero.
- **Reducción:** `sumarServicios` calcula el subtotal de cada subcategoría.
- **Combinación:** suma servicios propios y subtotales hijos. La función pública `precioPaquete` aplica el descuento una sola vez al total combinado.

**`serviciosEnRango(categoria, min, max)`**

- **Caso base:** una categoría sin servicios ni subcategorías devuelve `[]`.
- **Reducción:** filtra los servicios de la categoría y visita recursivamente cada subcategoría.
- **Combinación:** concatena los servicios propios dentro del rango (incluyendo los límites) con los resultados de todas las ramas.

### Error común: descontar en cada llamada

Para el paquete de Cirugías, `Gata` cuesta $280.000 y `Perro` $500.000. El subtotal sin descuento es $780.000 y el precio correcto es `$780.000 × 0,90 = $702.000`.

Si la función recursiva descontara en `Esterilización` y luego otra vez en `Cirugías`, produciría `$780.000 × 0,90 × 0,90 = $631.800`. Ese resultado aplica un descuento total del 19 %, no del 10 %, por eso es incorrecto. Se evita separando la suma recursiva (`sumarServicios`) de la aplicación única del descuento (`precioPaquete`).

Si luego se agregaran subcategorías a `Cirugías`, la misma función las visitaría con llamadas recursivas y sumaría sus resultados; no se cambiaría el código.

# Cierre: Patitas v1.0 y resumen de los 12 MiniRetos

| MiniReto | Qué se construyó | Estructura elegida y motivo |
|---:|---|---|
| 1 | Nodo y cadena manual con las atenciones de Lola; recorrido y suma. | `Nodo` con referencia `siguiente`: muestra cómo se conectan objetos sin índices. |
| 2 | Lista enlazada con inserción al inicio y al final y seis estados de referencia. | Lista enlazada con `cabeza` y `cola`: ambas inserciones son O(1). |
| 3 | Búsqueda, inserción después de un nodo y eliminación con actualización de referencias. | Lista simplemente enlazada: permite modificar el historial recorriendo referencias, sin reindexar datos. |
| 4 | Registro clínico separado por mascota, reporte de atenciones, costo y vacunación. | Un índice por nombre que guarda una lista enlazada por paciente. |
| 5 | Cola FIFO, casos vacíos y comparación con `push`/`shift`. | Cola enlazada con `frente` y `final`: encolar y desencolar son O(1). |
| 6 | Recepción con dos filas y prioridad para urgencias, más tiempos de espera. | Dos colas FIFO, una por prioridad, conservan el orden de llegada de cada grupo. |
| 7 | Deshacer y rehacer acciones sobre historiales. | Dos pilas enlazadas LIFO: mantienen el orden de acciones y permiten revertirlas. |
| 8 | Integración de recepción, historiales y editor; corrección de un registro equivocado. | `Editor` aplica acciones al `RegistroClinico` y usa las dos pilas para corregirlas. |
| 9 | Catálogo anidado con conteo, listado y cálculo de profundidad. | Árbol de categorías y recursión para admitir cualquier profundidad. |
| 10 | Búsqueda con ruta, precio de paquete y filtro por rango. | Recursión con retorno temprano para buscar; suma auxiliar para aplicar un solo descuento al total. |
| 11 | Tamaño, costo y búsqueda recursivos; impresión inversa y prueba de 100.000 nodos. | Recursión sobre `siguiente`; la pila de llamadas permite imprimir al revés, pero tiene memoria O(n) y límite práctico. |
| 12 | Demo de cinco secciones, pruebas automatizadas y documentación del producto. | CommonJS (`require`/`module.exports`) y separación de `estructuras/` y `dominio/` facilitan reutilizar módulos. |

La demostración se ejecuta con `node demo.js`; la suite integrada, con `node pruebas/todo.js`. Las operaciones recursivas de lista se conservan como ejercicio, pero para historiales grandes se prefieren las iterativas: la llamada recursiva mantiene un marco por nodo y 100.000 nodos producen `RangeError: Maximum call stack size exceeded` en Node.js.
