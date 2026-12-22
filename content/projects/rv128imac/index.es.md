---
build:
  publishResources: false
title: "RV128IMAC — el núcleo del Exxo A1: memoria que se repara sola, coma flotante y aislamiento"
layout: rv128
weight: 2
estado: "23 dic 2026: memoria que se repara sola en ambos núcleos y 100 MHz, verificado en simulación y cierre de timing, 48 / 48 errores de diseño sembrados detectados, 0 ciclos perdidos; silicio, lo siguiente · En silicio desde el 15 dic 2026: protección de memoria entre hilos y sistemas operativos en silicio, 35 / 35 comprobaciones, Linux 20 / 20 · 13 dic: una unidad de coma flotante compartida por los dos hilos · 75 MHz desde el 9 dic · RISC-V de 128 bits con precisión simple y doble IEEE-754, 140 / 140 programas · Núcleo de procesador del HERCOSS Exxo A1"
seotitle: "RV128IMAC — núcleo RISC-V de 128 bits con coma flotante IEEE-754, funcionando en silicio — Hercoss"
summary: "Un procesador RISC-V de 128 bits que repara su propia memoria: desde el 23 de diciembre de 2026 las cachés, la traducción de direcciones y todos los registros de ambos núcleos están protegidos contra bits invertidos, verificado en simulación y con la prueba en silicio como siguiente paso. Corre Linux, habla entre CPUs con una sola instrucción y ahora calcula en coma flotante IEEE-754, probado en silicio. El RV128IMAC de Hercoss es el procesador del HERCOSS Exxo A1: RISC-V de 128 y 64 bits en un núcleo, Linux 6.6, una llamada entre CPUs en 1.35 µs y SHA-3 en hardware de hasta 129 MB/s desde un proceso Linux sin driver. El 7 de diciembre de 2026 su nueva unidad de coma flotante de precisión simple y doble pasó 140 de 140 programas de prueba en el prototipo FPGA, después de que más de 66 millones de vectores de prueba IEEE-754 coincidieran bit a bit con la referencia."
datos:
  - "Memoria que se repara sola en ambos núcleos (23 dic, simulación): 48 / 48 errores de diseño sembrados detectados"
  - "100 MHz en cierre de timing con toda la protección (23 dic); 75 MHz en silicio"
  - "Protección de memoria por hilo en silicio (15 dic): 35 / 35, Linux 20 / 20"
  - "Una FPU para los dos hilos de hardware, en silicio (13 dic)"
  - "Reloj del prototipo a 75 MHz desde el 9 dic, ≈ +17 % de rendimiento"
  - "RISC-V de 128 y 64 bits en un núcleo"
  - "IEEE-754 F + D en silicio: 140 / 140"
  - "66 M+ vectores IEEE bit a bit"
  - "Llamada entre CPUs en 1.35 µs"
  - "SHA-3 hasta 129 MB/s, sin driver"
  - "Linux 6.6 SMP"
  - "Anillo de 17 estaciones, 36 hilos en silicio"
  - "1.89–1.92 CoreMark/MHz"
---

{{< stats >}}
{{< stat "48 / 48" "errores de diseño sembrados a propósito en la nueva protección de memoria, todos detectados por las pruebas (23 dic, simulación)" >}}
{{< stat "100 MHz" "timing cerrado en el prototipo con dos núcleos, coma flotante y toda la protección, desde 75 MHz; la prueba en silicio es lo siguiente (23 dic)" >}}
{{< stat "0" "ciclos de reloj perdidos: los programas tardan exactamente los mismos ciclos con la nueva protección activa (23 dic, simulación)" >}}
{{< stat "35 / 35" "comprobaciones de protección de memoria pasan en silicio; Linux arranca 20 / 20 con cada hilo aislado en su propia memoria (15 dic)" >}}
{{< stat "+25 %" "más reloj en tres días: el prototipo pasó de 60 a 75 MHz el 9 de diciembre, coma flotante incluida, 140 / 140 programas" >}}
{{< stat "140 / 140" "programas de prueba pasan en silicio con la nueva FPU de precisión simple y doble (7 dic 2026)" >}}
{{< stat "66 M+" "vectores de prueba IEEE-754, cada resultado y cada bandera de excepción idénticos bit a bit a la referencia" >}}
{{< stat "1.35 µs" "un programa Linux llama a una función en otra CPU, unas 5× más rápido que una llamada al sistema vacía" >}}
{{< stat "129 MB/s" "SHA3-256 en hardware desde un proceso Linux normal, sin driver" >}}
{{< /stats >}}

{{< aviso "Resultados, no métodos" >}}
Esta página muestra lo que logra el núcleo y por qué importa, no cómo funciona
por dentro. Cada resultado dice dónde se probó: en simulación, en cierre de
timing o en silicio.
{{< /aviso >}}

## Nuevo, 23 de diciembre: un procesador que repara su propia memoria, a 100 MHz {#selfheal}

**El procesador de HERCOSS protege ahora su propia memoria contra bits
invertidos, y además se volvió más rápido.** Cada estructura de memoria del
procesador que guarda estado del programa se comprueba, y la mayoría de los
errores se reparan al vuelo sin que el software lo note.

{{< fig "rv-heal23.es.svg" "Bits invertidos en las cachés, los búferes de traducción y los registros, y lo que hace el procesador con cada uno. Verificado en simulación. Ilustración del resultado, no del método." >}}

| Estructura | Protección | Qué pasa cuando un bit se invierte |
|---|---|---|
| Caché de instrucciones | Detección de errores | Se vuelve a leer, transparente |
| Caché de datos | Corrige errores simples, detecta dobles | Corregido en su sitio, transparente; una limpieza en segundo plano elimina errores antes de que se acumulen |
| Búferes de traducción de direcciones y de protección de memoria | Detección de errores, también dobles adyacentes | Entrada descartada y reconstruida, transparente |
| Registros enteros y de coma flotante, ambos núcleos, modos de 64 y 128 bits | Corrige errores simples, detecta dobles | Registro reparado, instrucción repetida, transparente |

**Por qué importa:** en órbita, en un coche o en un centro de datos, un solo bit
invertido puede convertir un programa correcto en una respuesta equivocada que
nadie ve. Este procesador está hecho para repararlo, o para detenerse y avisar.

### Nunca se usa en silencio

{{< fig "rv-errpath23.es.svg" "La mayoría de los errores se reparan al vuelo; uno que no se puede corregir detiene la instrucción con precisión, y cada evento se registra en el formato estándar de RISC-V." >}}

- **Los errores que no se pueden corregir nunca se usan en silencio.** La
  instrucción afectada se detiene con una excepción precisa de error de
  hardware, para que el sistema operativo contenga el daño.
- **Cada evento se registra** en un banco de errores que sigue el estándar
  abierto de RISC-V para el reporte de errores (RERI), así que el software de
  sistema estándar puede leerlo.
- **El chip puede probarse a sí mismo:** un inyector de fallos integrado le
  permite comprobar su propia protección en campo.

### Un tercio más de reloj, cero ciclos perdidos

{{< fig "rv-clock23.es.svg" "El reloj del prototipo de 60 a 100 MHz, y los mismos programas en los mismos ciclos de reloj con la nueva protección activa. Los 100 MHz son un resultado de timing; su prueba en silicio es lo siguiente." >}}

El procesador, con dos núcleos, cachés, coma flotante y toda la protección
anterior, **cierra timing a 100 MHz en nuestra implementación prototipo, desde
75 MHz.** Y la protección no cuesta velocidad: los 20 programas de referencia,
las pruebas multinúcleo y las de protección de memoria tardan **exactamente los
mismos ciclos de reloj** antes y después.

### 48 errores sembrados, 48 detectados

{{< fig "rv-bugs23.es.svg" "Cuarenta y ocho errores de diseño se sembraron a propósito en la lógica de protección; las pruebas los detectaron todos." >}}

Cada estructura protegida se prueba invirtiendo bits reales mientras el
procesador ejecuta programas, instrucción a instrucción contra un modelo de
referencia, en ambos núcleos, con y sin coma flotante, en modos de 64 y 128
bits.

### Qué está probado, y dónde

{{< fig "rv-status23.es.svg" "Estado al 23 de diciembre de 2026 y los tres pasos siguientes." >}}

- **En silicio en nuestro laboratorio, con nuestros propios métodos:** el
  procesador a 75 MHz, con protección de memoria (PMP) y coma flotante en ambos
  núcleos.
- **En simulación y en cierre de timing:** todo lo nuevo de esta sección.
- **Aún no en silicio:** la nueva protección contra errores y el paso a 100 MHz.
  **Esa prueba en laboratorio es el próximo hito.** No se afirma ninguna prueba
  de radiación.
- **Lo que cuesta hoy:** la protección de los registros añade cerca de un **4 %**
  a la lógica del procesador; una optimización que debería reducirlo está en
  validación. El paso de los búferes de traducción dejó el procesador un poco
  más pequeño, no más grande.

**Siguiente:** el procesador protegido en silicio; después errores de bus,
watchdogs y gestión de errores en el firmware y en Linux; y luego dos sistemas
Linux lado a lado en un chip, aislados y seguros ante fallos.

## Nuevo, 15 de diciembre: cada hilo aislado en su propia memoria, en silicio {#memprot}

**Dos sistemas operativos ya pueden compartir un núcleo RV128IMACFD sin poder
tocar la memoria del otro, en silicio.** Cada hilo de hardware tiene 16
regiones de memoria protegidas propias. Las 35 comprobaciones de protección
pasan, y Linux arranca 20 de 20 veces en dos hilos con la protección activa. El
firmware estándar de Linux para RISC-V la reconoce sin cambios.

{{< fig "rv-memprot15.es.svg" "Protección de memoria entre los dos hilos de hardware de un núcleo, en silicio el 15 de diciembre de 2026. Ilustración del resultado, no del método." >}}

- **Por qué importa:** un satélite puede correr su software de vuelo y una
  aplicación de carga útil, o un vehículo sus funciones de seguridad y su
  entretenimiento, en un solo núcleo, cada uno aislado en su propia memoria. Un
  fallo o un ataque en uno no puede alcanzar al otro.
- **Aislamiento sin perder velocidad:** la protección cuesta **2.5 % más de
  área, y el reloj se mantiene en 75 MHz.**
- **Estándar, no exótico:** el firmware existente de Linux para RISC-V la usa
  tal cual; no hace falta software especial.
- **Empezó el mismo día: memorias que se reparan solas.** El primer resultado
  llegó el [23 de diciembre](#selfheal), verificado en simulación.

## El núcleo de un vistazo {#glance}

{{< fig "rv-glance15.es.svg" "Un núcleo RV128IMACFD y el anillo HERCOSS. Todo lo que está dentro del recuadro sombreado corre hoy en silicio." >}}

El anillo conecta el núcleo con aceleradores y con otras CPU sin ninguna capa de
software en medio. Todas las cifras de abajo vienen del prototipo FPGA del Exxo
A1 en nuestro laboratorio; **no son el reloj del chip final.**

{{< fig "rv-numbers15.es.svg" "Cifras clave del RV128IMACFD, medidas en el prototipo FPGA." >}}

| Área | Resultado | Qué significa |
|---|---|---|
| Protección de memoria | **16 regiones por hilo; 35 / 35 comprobaciones; Linux 20 / 20** | Cada hilo o sistema operativo aislado en su propia memoria |
| Costo de la protección de memoria | **+2.5 % de área, mismos 75 MHz** | Aislamiento sin perder velocidad de reloj |
| Coma flotante en los dos hilos | **7 / 7 pruebas de dos hilos, 140 / 140 programas** | Los dos hilos calculan en coma flotante a la vez en una unidad compartida |
| Costo de compartir una FPU | **+0.7 % de área, mismos 75 MHz** | Un segundo hilo obtiene coma flotante casi sin área |
| Tamaño de la FPU | 11,908 LUT, 8 DSP | Una unidad F + D completa |
| Velocidad de la FPU sola | **113 MHz** | Lista para relojes de chip más altos que los del prototipo |
| División y raíz cuadrada | 3 a 33 ciclos, 0 DSP | Termina antes con resultados exactos: más rápida y con menos energía |
| Multiplicación-suma fusionada | 7 ciclos, un resultado por ciclo | Rendimiento completo en f32 y f64 |
| Margen de reloj de la CPU | 91 → 113 MHz por sí sola | Un pipeline más profundo subió el límite propio de la CPU cerca de 24 % |
| Área ahorrada con el préstamo de créditos del anillo | 6,160 LUT | Misma velocidad, cerca del 5 % del prototipo |

## Nuevo, 13 de diciembre: una FPU, dos hilos, en silicio {#fpushare}

**Los dos hilos de hardware de un núcleo RV128IMACFD calculan ya en coma
flotante al mismo tiempo, con una sola unidad compartida, en silicio.** Los 140
programas de prueba y 7 de 7 pruebas específicas de dos hilos pasan a 75 MHz.
El segundo hilo obtiene precisión simple y doble IEEE-754 completa por **1,085
LUT más, el 0.7 % de la FPGA,** y sin perder reloj.

{{< fig "rv-fpushare.es.svg" "Una unidad de coma flotante sirviendo a los dos hilos de hardware de un núcleo, medida en silicio el 13 de diciembre de 2026." >}}

- **Por qué importa:** Linux multinúcleo tiene coma flotante en cada hilo por el
  área de una sola unidad. El área es costo de silicio y consumo en reposo, en
  órbita y en tierra.
- **Cada operación lleva una etiqueta,** así que una operación interrumpida
  nunca se confunde con la siguiente; esas mismas etiquetas permiten que una
  unidad sirva a dos hilos. Varias operaciones en curso a la vez es el siguiente
  paso.
- **Coma flotante que no cuesta nada si no se usa:** la unidad se puede apagar
  cuando ningún programa la necesita, despierta dentro de un paso que el sistema
  operativo hace de todos modos, y los programas solo enteros nunca la
  encienden.

## Hacia dónde vamos: un sistema de procesador de alta gama {#next}

**La siguiente etapa convierte un núcleo probado en un sistema de procesador de
alta gama completo:** dos núcleos RV128IMACFD trabajando a la vez, cada uno
capaz de dividirse en dos hilos de 64 bits, aislados entre sí y protegidos
contra fallos de memoria.

{{< fig "rv-system.es.svg" "La siguiente etapa: dos núcleos RV128IMACFD, uno con dos sistemas operativos aislados y otro sirviendo criptografía post-cuántica, unidos solo por el anillo HERCOSS. En curso." >}}

| Parte del sistema | Papel |
|---|---|
| Núcleo 0, hilo A | Linux, solo o junto con el hilo B como un Linux multinúcleo |
| Núcleo 0, hilo B | Un segundo Linux o un programa de tiempo real, aislado del hilo A |
| Núcleo 1 | Motor post-cuántico: intercambio de claves y firmas como servicio |
| Anillo HERCOSS | **El único camino entre los núcleos:** sin memoria compartida, solo mensajes |

| Capacidad que se añade | Por qué importa | Probado en |
|---|---|---|
| Protección de memoria entre hilos | Dos sistemas operativos en un núcleo no pueden tocar la memoria del otro | **En silicio desde el 15 de diciembre** |
| Memorias con corrección de errores (cachés, bancos de registros, traducción de direcciones) y aviso | **Un bit invertido se corrige o se avisa por la interfaz estándar de errores de RISC-V, nunca se usa en silencio:** el estándar para espacio, automoción y servidores | **Verificado en simulación y cierre de timing desde el 23 de diciembre;** silicio, lo siguiente |
| Linux con coma flotante en cada hilo; dos Linux lado a lado | Cargas mixtas en un chip, cada una en su dominio protegido | Silicio |
| Servicio post-cuántico entre núcleos | Un programa Linux obtiene claves seguras ante cuánticos del otro núcleo sin salir del suyo | Silicio, medido de extremo a extremo |
| Puerto de depuración, prueba formal del conjunto de instrucciones, suite oficial de cumplimiento | Lo que revisan los licenciatarios antes de adoptar un núcleo | Simulación y herramientas formales |
| Errores de bus, watchdogs, gestión de errores en firmware y Linux | Un fallo en cualquier parte del sistema se contiene y se avisa, no solo dentro del procesador | Siguiente, tras la prueba en silicio |

### Por qué estas pruebas son tan exhaustivas

{{< fig "rv-verify.es.svg" "Cada función pasa las mismas tres pruebas antes de contar: el modelo de referencia, los fallos sembrados y el silicio." >}}

Cada función se comprueba en simulación contra un modelo de referencia
independiente, instrucción por instrucción, con tiempos de memoria aleatorios y
errores sembrados a propósito. **Una función cuenta como verificada solo cuando
se detectan todos los errores sembrados;** luego el silicio lo confirma en la
placa del prototipo. Donde el sistema completo es mayor que la FPGA del
prototipo (dos núcleos completos con todas las protecciones), se prueba en
simulación exhaustiva y se muestra en la placa por partes; el sistema completo
está dimensionado para el chip HERCOSS Exxo A1. El orden de la hoja de ruta es
fijo, y **las fechas se anuncian solo cuando cada paso pasa en silicio.**

## Por qué HERCOSS construye núcleos tan potentes {#why}

{{< fig "rv-why.es.svg" "Tres necesidades que hoy vienen de chips separados, integradas en una familia de núcleos." >}}

Satélites, centros de datos, vehículos y redes seguras necesitan hoy tres cosas
en un solo chip a la vez: **muchos dominios de software aislados, tolerancia a
fallos de hardware y criptografía que sobreviva a los computadores cuánticos.**
Hoy vienen de chips separados o bloques añadidos, cada uno con su costo en área,
consumo, latencia y superficie de ataque.

HERCOSS integra las tres en una familia de núcleos, unidos por un anillo que los
mantiene aparte por diseño. Esa es la intención detrás del RV128IMACFD y del
nodo de seguridad PQ_LSL:

- **Rendimiento donde decide una misión:** un procesador que corre Linux, llama
  a otra CPU con una instrucción, calcula en IEEE-754 y ejecuta aritmética
  post-cuántica en hardware, medido en silicio en cada paso.
- **Fiabilidad como regla de diseño, no como añadido:** los errores se corrigen
  o se avisan, nunca se usan en silencio, desde las memorias hasta el anillo.
- **Seguridad que dura toda la vida del hardware:** un satélite lanzado en esta
  década debe seguir protegiendo sus enlaces cuando lleguen los computadores
  cuánticos.
- **Soberanía:** cada núcleo está escrito desde un archivo vacío y es propiedad
  de Hercoss, sin ningún procesador licenciado dentro.

**Este no es un procesador convencional.** Se construye con un objetivo: ser el
procesador más rápido capaz de ir de la Tierra al espacio, tolerante a la
radiación por diseño, y nuestra meta en trabajo post-cuántico es el núcleo
RISC-V más rápido para criptografía post-cuántica. Cada cifra de esta página
está medida; el objetivo es hacia donde trabajan las mediciones.

## Nuevo, 10 de diciembre: instrucciones post-cuánticas en silicio {#lattice}

**El RV128IMAC tiene ya sus propias instrucciones para aritmética de retículos,
las matemáticas de los nuevos estándares post-cuánticos, y corren en silicio.**
Procesan varios coeficientes de un polinomio en un registro. El 10 de diciembre
de 2026 los tres bucles centrales de ML-KEM corrieron **5.1, 5.4 y 4.9 veces más rápido** que con instrucciones estándar, y una decapsulación completa 2.2 veces más rápido, con resultados iguales al código
estándar y al vector de prueba de FIPS 203. Cuestan cerca del 3 % de la lógica y
nada de velocidad de reloj, y cada una tarda lo mismo sean cuales sean sus
datos.

{{< fig "rv-lattice.es.svg" "Los tres bucles centrales de ML-KEM a 75 MHz, instrucciones estándar frente a nuevas, medidos en la misma corrida en silicio." >}}

- **Decapsulación ML-KEM-1024: de 153.4 ms a 9.35 ms en cuatro días, dieciséis veces más rápida,** todo medido en la placa.
- **Por ciclo de reloj supera a un núcleo de aplicación convencional:** 0.70 millones de ciclos por decapsulación, frente a 1.21 millones de un ARM
  Cortex-A72 con el mismo código C simple. El A72 aún termina antes en la placa
  del prototipo, donde su reloj es trece veces más rápido; lo que se traslada al
  silicio del A1 es el número de ciclos.
- La historia completa está en la [página de PQ_LSL](/es/projects/pq-lsl/).
- **Lo siguiente:** un segundo conjunto de instrucciones para el resto de ML-KEM
  (formatos de bytes, compresión, muestreo de ruido) está verificado en
  simulación, la placa sigue; el soporte de ML-DSA está diseñado.

{{< fig "rv-pqsteps.es.svg" "Las instrucciones post-cuánticas del procesador: en silicio, en simulación, diseñadas." >}}

## Nuevo, 9 de diciembre: un cuarto más de reloj en tres días {#clock}

**Dos días después de que la coma flotante llegara al silicio, el mismo sistema
ganó un cuarto más de reloj.** Un pipeline más profundo subió el límite propio
de la CPU en cerca de un 24 %, y el 9 de diciembre el prototipo entero, FPU
incluida, pasó **de 60 a 75 MHz**. Los **140 programas de prueba** vuelven a
pasar, y los programas corren **cerca de un 17 % más rápido** en total.

{{< fig "rv-clock.es.svg" "7 de diciembre frente a 9 de diciembre de 2026: el mismo sistema, coma flotante incluida, en silicio en nuestro laboratorio." >}}

| | 7 dic 2026 | 9 dic 2026 |
|---|---|---|
| Reloj del prototipo | 60 MHz | **75 MHz** |
| Margen de timing restante | 0.02 ns | **0.50 ns** (más 1 ns de banda de guarda) |
| CPU sola, margen de reloj | 91 MHz | **113 MHz** |
| Programas de prueba que pasan en silicio | 140 / 140 | **140 / 140** |
| Rendimiento neto | referencia | **cerca de un 17 % más** |
| Lógica usada | 116,489 LUT | 119,749 LUT (+2.8 %) |

Una configuración de dos CPUs con el motor SHA-3 también cierra timing a 75 MHz.

**Lo que viene en el núcleo:** una unidad de coma flotante que sirve a los dos
hilos de hardware está en verificación, para que Linux multinúcleo tenga coma
flotante en cada CPU por el área de una sola unidad. Las instrucciones para
aritmética post-cuántica están en silicio desde el 10 de diciembre, y un **modo de tiempo
independiente de los datos** para multiplicación y división, para que el tiempo
de una operación no diga nada de sus operandos, se validó en silicio el 9 de
diciembre. En la misma placa la decapsulación ML-KEM-1024 del núcleo pasó de
153.4 ms a **9.35 ms** en cuatro días; la historia completa está en la
[página de PQ_LSL](/es/projects/pq-lsl/).

## Nuevo, 7 de diciembre: coma flotante bien hecha {#fpu}

**RV128IMAC ahora calcula en coma flotante: un núcleo RISC-V de 128 bits con
una unidad IEEE-754 de calidad de producción, funcionando en silicio.** El 7 de
diciembre de 2026 la nueva unidad de precisión simple (F) y doble (D) pasó **140
de 140 programas de prueba en el prototipo FPGA**, después de que **más de 66
millones de vectores de prueba IEEE-754 coincidieran bit a bit con la
referencia.** Enteros, multiplicación/división, atómicas, instrucciones
comprimidas y ahora F y D: en modo de 64 bits es la clase RV64GC, la base que
necesitan un sistema operativo y las aplicaciones reales.

{{< fig "rv-fpu.es.svg" "La unidad de coma flotante en silicio, 7 de diciembre de 2026. Prototipo FPGA del Exxo A1 a 60 MHz; no es la velocidad del chip final." >}}

| | Resultado | Qué significa |
|---|---|---|
| Coma flotante en silicio | **140 / 140** programas de prueba pasan | F y D funcionan en hardware real, el lado entero intacto |
| Exactitud IEEE-754 | **Más de 66 millones** de vectores, bit a bit | Cada resultado y cada bandera de excepción coinciden con la referencia |
| Tamaño de la FPU | **11,908 LUT, 8 DSP** | Unidad F + D completa, cerca del 8 % de la FPGA del prototipo |
| Velocidad de la FPU sola | **113 MHz** | Lista para relojes de chip más altos que los 75 MHz del prototipo |
| División y raíz cuadrada | **3 a 33 ciclos, 0 DSP** | Termina antes si el resultado es exacto: más rápida y con menos energía |
| Multiplicación-suma fusionada | **7 ciclos, una por ciclo** | Rendimiento completo para flotantes de 32 y 64 bits |
| Prototipo con FPU, 75 MHz | **119,749 LUT (79.7 %)** | Queda espacio para más aceleradores |

### Qué logra la FPU

- **Coma flotante que no cuesta nada cuando no se usa.** La FPU puede apagarse
  siempre que ningún programa la use. Despierta durante el paso normal de primer
  uso del sistema operativo, así que el despertar se esconde dentro de un paso
  que ocurre de todos modos, y los programas solo de enteros nunca la
  encienden.
- **Quieta cuando espera, rápida cuando es exacto.** Nada dentro de la FPU
  conmuta mientras espera, y el divisor se detiene en cuanto el resultado es
  exacto, por ejemplo al dividir por una potencia de dos: menos ciclos y menos
  energía.
- **Resultados etiquetados de extremo a extremo.** Cada operación de la FPU
  lleva una etiqueta, así que una operación interrumpida nunca se confunde con
  la siguiente. Las mismas etiquetas permitirán que una FPU sirva a dos hilos
  de hardware o mantenga varias operaciones en curso.

## Seis semanas, cada paso probado en el prototipo

{{< fig "rv-journey23.es.svg" "Del primer silicio a un núcleo que se repara solo. Verde: en silicio; azul: verificado en simulación." >}}

| Fecha (2026) | Hito | Prueba |
|---|---|---|
| 23 dic | **Memoria que se repara sola en ambos núcleos, y 100 MHz** | **Verificado en simulación y cierre de timing: 48 / 48 errores de diseño sembrados detectados, mismos ciclos; silicio, lo siguiente** |
| 15 dic | **Protección de memoria entre hilos y sistemas operativos, en silicio** | **Las 35 comprobaciones de protección pasan; Linux arranca 20 / 20 en dos hilos; 2.5 % más de área, mismos 75 MHz** |
| 13 dic | **Una unidad de coma flotante compartida por los dos hilos de hardware, en silicio** | **140 / 140 programas y 7 / 7 pruebas de dos hilos a 75 MHz; 0.7 % más de área** |
| 12 dic | Multiplicación y división de tiempo constante, como exige la criptografía | Verificado en simulación; regresión completa en verde, cada capa contra el modelo de referencia |
| 11 dic | Segundo conjunto de instrucciones post-cuánticas (formatos de bytes, compresión, muestreo) | Verificado en simulación contra FIPS 203; la placa sigue |
| 10 dic | **Instrucciones de aritmética de retículos en silicio** | **Decapsulación ML-KEM-1024 en 9.35 ms, 16× más rápida que la primera medición** |
| 9 dic | **Reloj del prototipo de 60 a 75 MHz** con un pipeline más profundo, coma flotante incluida | **140 / 140 programas a 75 MHz; cerca de un 17 % más de rendimiento** |
| 7 dic | **Coma flotante de precisión simple y doble en silicio** | **140 / 140 programas** |
| 6 dic | FPU completa: aritmética, división, raíz cuadrada, conversiones, comparaciones | Más de 66 millones de vectores IEEE bit a bit; 113 MHz sola |
| 5 dic | Etapa de pipeline más profunda en silicio | Cerca de 1 ns más de margen de timing para todo el chip |
| 3 dic | Estado de préstamo de créditos del anillo movido a memoria | 6,160 LUT ahorrados a la misma velocidad, en silicio |
| 26 nov | Anillo de 17 estaciones con 36 hilos de hardware en una FPGA | A plena carga, cero errores |
| 23–25 nov | Motor SHA-3 desde Linux: 97.7 MB/s, luego 129 MB/s | De 123 a 150 veces el software; prueba de estrés Linux SMP 20 / 20 |
| 20 nov | XCALL desde un programa Linux 6.6 estándar a otra CPU | Bucle de 10,000 llamadas pasa; unos 1.35 µs por llamada |
| Nov | Núcleo doble de 128/64 bits; primera corrida en silicio sin sistema operativo | 29 / 29 programas iguales a la referencia |

## Pruebas, no promesas

**Cada función se prueba de tres maneras antes de salir: contra la referencia
oficial, contra fallos deliberados y en silicio.**

{{< fig "rv-proof.es.svg" "Las tres pruebas detrás de la unidad de coma flotante." >}}

| Evidencia | Resultado |
|---|---|
| Multiplicación-suma fusionada IEEE-754, suite de la industria (TestFloat) | **62.7 millones de vectores, bit a bit** |
| Conversiones IEEE-754, suite de la industria | **2.7 millones de vectores, bit a bit** |
| Comparación instrucción por instrucción con el modelo de referencia | 1 millón de vectores de instrucciones de la FPU, más programas aleatorios en paralelo |
| Fallos de diseño inyectados a propósito y detectados por las pruebas | **38 de 38** (cuatro suites: 12/12, 8/8, 6/6, 12/12) |
| Errores de diseño sembrados en la nueva protección de memoria, detectados por las pruebas | **48 de 48** (23 de diciembre, simulación) |
| Pruebas oficiales de arquitectura RISC-V, F y D | Todas pasan, en simulación y en silicio |
| Regresión en silicio con FPU | **140 / 140 programas** |
| Estrés Linux SMP con el motor SHA-3 | 20 / 20 corridas |
| Anillo a plena carga, 36 hilos de hardware | Cero errores |

La puntuación de inyección de fallos importa a los compradores: muestra que
**las pruebas encuentran errores reales,** no solo que el diseño pasa sus
propias pruebas.

## Un núcleo, dos anchos, muchas CPUs

- **RV128 para los espacios de direcciones de mañana, RV64 para el Linux de hoy,
  en el mismo silicio.** El modo RV128 da registros enteros de 128 bits y un
  espacio de direcciones de 128 bits; el modo RV64 corre software RISC-V
  estándar (Linux 6.6, OpenSBI, RTOS, compiladores estándar) sin cambios. El
  conjunto base RV128 sigue siendo un borrador en la especificación RISC-V,
  **así que un núcleo RV128 funcionando en silicio es poco común.**
- **El anillo HERCOSS**: CPUs y aceleradores
  como iguales. **17 estaciones y 36 hilos de hardware en una FPGA, cero
  errores a plena carga.** Las estaciones se prestan capacidad sin usar, lo que
  **ahorró 6,160 LUT a la misma velocidad** y se mantuvo justo a plena carga.
- **XCALL**: un programa Linux normal llama a
  una función en otra CPU, incluso una de otro ancho con su propia memoria
  privada, **con una sola instrucción:** sin llamada al sistema, driver,
  memoria compartida ni buzón. Se pueden añadir funciones en la CPU remota
  mientras Linux sigue corriendo.
- **Aceleradores que los programas Linux usan directamente**: el motor SHA-3 / Keccak del anillo corre **de 123 a 150
  veces más rápido que el software,** sin driver del kernel en el camino de los
  datos. Keccak es la pieza central de los estándares poscuánticos del NIST
  ML-KEM y ML-DSA.
- **Eficiencia del núcleo: de 1.89 a 1.92 CoreMark/MHz**, y el trabajo en el
  pipeline subió el límite de reloj propio de la CPU cerca de un 8 %, a
  87–94 MHz sola.

*Cada cifra de silicio de esta página viene del prototipo FPGA del Exxo A1, a 60 MHz hasta el 8 de diciembre y a 75 MHz desde entonces. Estas frecuencias no son la
velocidad del chip final.*

## 2 de diciembre: el doble de tráfico, y el núcleo crítico sigue llegando primero {#guaranteed}

**Medido en silicio: el anillo de núcleos de HERCOSS ahora transporta casi el
doble de tráfico, y el núcleo crítico sigue terminando su trabajo entre un 17 y
un 20 % antes. Un solo ajuste decide qué parte del anillo tiene garantizada ese
núcleo.**

{{< stats >}}
{{< stat "1.9×" "mensajes por ciclo de reloj en el mismo anillo, con cada estación enviando tan rápido como puede" >}}
{{< stat "−17 %" "tiempo del trabajo del procesador a plena carga con una cuota garantizada fijada por software; −20 % con una cuota mayor" >}}
{{< stat "−36 %" "frente a hace tres semanas, con el anillo saturado: 10.16 → 6.49 millones de ciclos" >}}
{{< stat "0" "errores en 9 a 14 millones de mensajes por corrida, cada uno comprobado" >}}
{{< /stats >}}

Una interconexión compartida suele obligar a elegir. Si se ajusta para el
rendimiento, el único núcleo que no puede esperar recibe lo que sobra. Si se
ajusta para ese núcleo, todos los demás van más lentos.

**Este paso elimina casi toda esa elección.** La capacidad del anillo casi se
duplicó, y eso ayuda a todas las estaciones. Además, el software del sistema
puede dar a una estación una **cuota garantizada** del anillo, en ejecución, y
retirársela. Un ordenador de una nave podría garantizar su cuota al núcleo de
control de actitud durante una maniobra y liberarla después, sin cambiar el
hardware ni reiniciar, mientras los datos de la carga útil siguen fluyendo al
doble del ritmo anterior. Es un enfoque que no hemos visto en otra parte.

### La capacidad sola no era la victoria

{{< fig "rv-guarantee.es.svg" "El mismo trabajo SHA-3 de 1 MiB en el mismo anillo de 15 estaciones a plena carga. Sin cuota garantizada, la capacidad extra se la llevaron las estaciones ocupadas; con ella, el trabajo es más rápido que antes mientras el anillo transporta 1.9 veces el tráfico. Silicio, prototipo FPGA a 60 MHz." >}}

| En silicio, anillo de 15 estaciones, 60 MHz, plena carga | Tiempo del trabajo | Tráfico por ciclo | Mensajes comprobados |
|---|---|---|---|
| Hace dos días (resultado del 30 de noviembre) | 8.13 M ciclos | 1.0× | 6.0 M, 0 errores |
| Nueva capacidad, sin cuota garantizada | 10.40 M (+28 %) | 1.9× | 14.4 M, 0 errores |
| Nueva capacidad, **cuota garantizada** | **6.75 M (−17 %)** | **1.9×** | 9.4 M, 0 errores |
| Nueva capacidad, cuota garantizada mayor | **6.49 M (−20 %)** | 1.9× | 9.0 M, 0 errores |
| Anillo en reposo, antes y ahora | 5.36 M ambos | | |

- **No escondemos la fila del medio.** Con el doble de capacidad y sin
  garantía, los vecinos ocupados se la llevaron toda y el núcleo crítico fue un
  28 % más lento. También lo medimos en el chip. El resultado es la
  combinación.
- **Un ajuste, la misma imagen del chip.** La cuota garantizada se activa con
  un registro en una misma imagen de la FPGA, así que la comparación tiene una
  sola variable.
- **No cuesta nada en reposo.** Con el anillo en reposo, el trabajo tarda
  5,361,259 ciclos con las nuevas capacidades y 5,361,230 sin ellas: 29 ciclos
  de diferencia en 5.4 millones.
- **Pequeño.** Unas 200 celdas lógicas por estación, un 2 % del prototipo.

**Tres semanas en una línea:** sin ninguna de las funciones adaptativas del
anillo, el mismo trabajo tardaba 10.16 millones de ciclos con el anillo
saturado; con todas tarda 6.49 millones (un 36 % menos) mientras el anillo
transporta 1.9 veces el tráfico. A plena carga, el trabajo está ahora a un 21 %
de su tiempo en reposo; antes estaba a un 52 %.

### La simulación decía 23 %, el silicio dice 17 %

La simulación predijo un 23 % con la cuota garantizada; el silicio da un 17 %.
Misma dirección, menor tamaño. La diferencia aún no está explicada y queda
registrada como punto abierto. **Publicamos el 17.**

{{< detalle "Cómo se verificó y qué queda abierto" >}}
- Simulación exacta al ciclo, comprobada instrucción por instrucción contra un
  modelo de referencia, antes de cualquier síntesis para el chip.
- 18 fallos inyectados a propósito en la lógica de control de flujo, uno a uno:
  los 18 detectados.
- 18 configuraciones de estrés del anillo solo, incluida una en la que todas
  las estaciones reciben una cuota garantizada a la vez, más de lo que el
  anillo puede cumplir: va más lento, nunca se bloquea.
- En silicio, 9 a 14 millones de mensajes por corrida, cada uno verificado:
  enviados = recibidos, cero errores, en todas las corridas.
- **Aún no hecho:** una prueba de equidad específica para la lógica de la cuota
  garantizada. Es el siguiente punto de verificación.
{{< /detalle >}}

**Alcance, con honestidad:** prototipo FPGA con un núcleo de procesador real,
el acelerador SHA-3 y 13 estaciones de tráfico que se autoverifican; no 16
núcleos reales ni un ASIC. La carga es un peor caso deliberado, con cada
estación de tráfico enviando tan rápido como puede; las cargas reales son más
ligeras, y ahí la ganancia para el núcleo crítico es menor (nula con el anillo
en reposo). "1.9×" es una proporción entre corridas medidas de la misma forma.
Esta síntesis tiene el margen de tiempo más justo de la serie, aunque se
cumple; el límite está en el núcleo del procesador, no en el anillo, y no se
afirma una frecuencia de reloj mayor.

## 30 de noviembre: predicho 19 %, medido 20 %, en silicio {#adaptive}

**Medido en silicio: la fábrica HERCOSS da capacidad a quien está
transmitiendo, y un procesador que alimenta a un acelerador termina su trabajo
20 % antes en un anillo saturado. La simulación había predicho 19 %.**

{{< stats >}}
{{< stat "−20 %" "de tiempo del trabajo a plena carga, medido en silicio; la simulación predijo 19 %" >}}
{{< stat "2.3×" "más rápido el bucle más lento a plena carga: 26.1 → 11.4 ciclos por 8 bytes" >}}
{{< stat "−34 %" "junto con la prioridad de servicio de la semana pasada: 10.16 → 6.67 millones de ciclos" >}}
{{< stat "0" "errores en 6 a 8 millones de mensajes de fondo por corrida, cada uno revisado" >}}
{{< /stats >}}

En cualquier interconexión compartida, cada emisor tiene permitida una
cantidad fija de tráfico en vuelo hacia cada receptor. Si es baja, un núcleo
que envía datos a un acelerador se arrastra, porque la distancia en el anillo
se convierte en espera. Si es alta, cada estación carga memoria que está vacía
casi todo el tiempo.

**La fábrica HERCOSS ya no toma esa decisión en tiempo de diseño. La capacidad
sigue al tráfico, automáticamente.** El software no hace nada: ni
configuración, ni ajuste, ni cambio de código. Es un enfoque que no hemos visto
en otra parte.

### Una sola imagen del chip, con la función apagada y encendida

Una prueba A/B en un chip normalmente significa dos compilaciones, dos
colocaciones y una discusión sobre qué diferencia se está midiendo de verdad.
**Pusimos el interruptor en el hardware: una imagen FPGA, una colocación, un
bit de registro.** El mismo trabajo de SHA-3 de 1 MiB pasa por el acelerador
con la función apagada y encendida, con la misma carga. Nada más cambia.

{{< fig "rv-silicon-ab.es.svg" "El mismo trabajo en la misma imagen del chip con la capacidad adaptativa apagada y encendida, con tres cargas del anillo. Silicio, prototipo FPGA a 60 MHz." >}}

| En silicio, anillo de 15 estaciones, 60 MHz | Capacidad adaptativa | Trabajo completo | Bucle más lento (ciclos por 8 bytes) |
|---|---|---|---|
| Saturado | apagada | 10.16 M ciclos | 26.1 |
| Saturado | **encendida** | **8.13 M (−20 %)** | **11.4 (−57 %)** |
| Saturado, núcleo marcado crítico | apagada | 8.07 M | 18.5 |
| Saturado, núcleo marcado crítico | **encendida** | **6.67 M (−17 %)** | **7.95 (−57 %)** |
| En reposo | apagada | 5.95 M | 10.5 |
| En reposo | **encendida** | **5.36 M (−10 %)** | **6.9** |

- **20 % a plena carga, 10 % con el anillo en reposo.** La ganancia es para un
  núcleo que envía datos a un acelerador; los demás bucles se quedan igual o
  mejoran un poco.
- **Nadie más lo paga.** De 6 a 8 millones de mensajes de fondo por corrida,
  cada uno revisado: enviados = recibidos, cero errores, en cada corrida.
- **Con el anillo en reposo, el bucle más lento ya no espera a la fábrica:** su
  tiempo de espera bajó de 479,000 ciclos a 148.

### La simulación tenía el número correcto antes de que existiera el chip

{{< fig "rv-predict.es.svg" "Predicción contra medición en el anillo saturado, y el tiempo de espera con el anillo en reposo. Simulación y silicio." >}}

La función se diseñó, se simuló ciclo a ciclo contra un modelo de referencia y
se atacó con 14 fallos inyectados antes de acercarse al chip. **La simulación
predijo que el bucle más lento mejoraría 57 % y el trabajo 19 %; el silicio da
57 % y 20 %.** Dos repeticiones de la misma corrida en silicio difieren en
0.07 %. Así es como se reduce el riesgo de cada paso hacia el Exxo A1: predecir
un número y después medir el mismo número en silicio.

### Se suma al resultado de la semana pasada

{{< fig "rv-stack.es.svg" "Capacidad adaptativa y prioridad de servicio definida por software juntas, anillo saturado. Silicio." >}}

Junto con la [prioridad de servicio definida por software](#priority), el mismo
trabajo pasa de **10.16 a 6.67 millones de ciclos (34 % menos)**, y el bucle
más lento de **26.1 a 7.95 ciclos por 8 bytes (3.3 veces más rápido).**

{{< detalle "Para los amantes de los chips: el camino a estos números no fue fácil" >}}
La primera versión de la función aceleró el bucle principal y frenó otros dos;
se corrigió tras medir, antes de publicar nada. Del lado del chip, dos
compilaciones quedaron demasiado llenas para cerrar: una no cumplió timing y
otra no se pudo enrutar. Recortamos el anillo del prototipo de 17 a 15
estaciones para recuperar margen, y la compilación que lleva estos resultados
tiene el mejor margen de timing de la serie. Los resultados de 17 estaciones
del 27 de noviembre siguen siendo válidos para esa compilación. Dos
repeticiones en silicio difieren en 0.07 %, así que el 20 % no es ruido.
{{< /detalle >}}

**Alcance, con honestidad:** prototipo FPGA con un núcleo de procesador real,
el acelerador SHA-3 y 13 estaciones de tráfico que se revisan solas; no son 16
núcleos reales ni un ASIC. La ganancia se mide para un núcleo que envía datos a
un acelerador. No se afirma ningún ahorro de memoria.

## 27 de noviembre: el software decide quién va primero {#priority}

**El anillo de núcleos de HERCOSS ya funciona en silicio real a longitud
completa y a plena carga, y el software decide a quién se atiende primero.**

{{< stats >}}
{{< stat "17" "estaciones en un anillo, en silicio: un núcleo real, el acelerador SHA-3 y 15 estaciones de tráfico" >}}
{{< stat "~9 M" "de mensajes por corrida, todos revisados: 0 errores, 0 perdidos, 0 duplicados" >}}
{{< stat "−36 %" "de tiempo para el mismo trabajo cuando el núcleo y su acelerador se marcan como críticos, con el anillo saturado" >}}
{{< stat "0" "reinicios o cambios de hardware: el software fija la prioridad por estación, en ejecución" >}}
{{< /stats >}}

{{< fig "ring17-silicon.es.svg" "Una versión de 17 estaciones del anillo de núcleos de HERCOSS en la placa FPGA: un núcleo RV128IMAC, el acelerador SHA-3 y quince estaciones de tráfico autoverificables. Ocupa el 95 % del dispositivo." >}}

Cada uno de los cerca de nueve millones de mensajes por corrida se revisa:
contenido, remitente, destinatario y orden, en corridas repetidas mientras el
núcleo calcula el hash de 1 MiB con el acelerador. **Cero errores, cero
perdidos, cero duplicados.**

### Por qué importa

En un chip de muchos núcleos, algunos hacen trabajo que no puede esperar:
lazos de control, monitores de seguridad, el núcleo que alimenta a un
acelerador. Otros hacen trabajo masivo al que solo le importa el rendimiento.
La mayoría de las interconexiones en chip tratan a todos igual, o fijan las
prioridades en hardware al diseñar el chip.

El anillo de HERCOSS permite que **el software del sistema asigne la prioridad
de servicio por estación, en ejecución.** En un satélite, el núcleo de control
de actitud se puede marcar como crítico durante una maniobra y volver a normal
después: sin cambiar hardware y sin reiniciar.

{{< fig "prio-mission.es.svg" "Cómo podría usarlo una misión. Es una ilustración; aún no se ha demostrado en software de vuelo." >}}

### Medido en silicio, en un peor caso a propósito

La prueba es siempre el mismo trabajo, 1 MiB de SHA-3 por el acelerador, en un
anillo que quince vecinas mantienen saturado a propósito. Solo cambia el
ajuste de prioridad.

{{< fig "prio-results.es.svg" "El mismo trabajo en silicio a 60 MHz con tres ajustes de prioridad. Con el núcleo y el acelerador marcados como críticos, el trabajo termina un 36 % antes y su bucle principal corre un 42 % más rápido." >}}

| Prioridad de servicio | Tiempo del trabajo | Bucle principal | Mensajes de tráfico movidos |
|---|---|---|---|
| Igual para todas las estaciones | 13.35 M ciclos | 9.19 ciclos / 8 bytes | 8.9 M |
| **Núcleo + acelerador críticos** | **8.60 M ciclos (−36 %)** | **5.29 (−42 %)** | 8.4 M |
| Críticos, ajuste moderado | 9.28 M ciclos (−30 %) | 6.20 | 9.1 M |

Las estaciones críticas terminaron su trabajo más de un tercio antes (hasta un
50 % en bucles individuales), y **el tráfico del resto del anillo no bajó.** En
cada corrida: enviados = recibidos, 0 errores, nada pendiente. La simulación
coincide en la dirección, con la estación crítica un 23 % más rápida y un 33 %
más de tráfico por ciclo, y revisa las mismas configuraciones instrucción por
instrucción contra un modelo de referencia.

### La distancia casi no cuesta

{{< fig "ring-distance.es.svg" "En un anillo libre, el bucle principal de hashing corre exactamente igual de rápido con 17 estaciones que con 2." >}}

{{< detalle "Para los amantes de los chips: justicia sin el compromiso de siempre" >}}
En una interconexión compartida, la justicia suele ser un compromiso que se
fija al diseñar. Si se favorece el rendimiento, alguna estación se queda sin
turno; si se favorece la justicia, todas se frenan. Primero medimos ese
compromiso en nuestro propio anillo y después lo eliminamos: cuando las
estaciones críticas en latencia y las de trabajo masivo se configuran de forma
distinta, ganan las dos a la vez. El software elige las clases, y las cifras
en silicio están en la tabla de arriba. No hemos visto un anillo en chip que
exponga al software la prioridad de servicio por estación, en ejecución, de
esta forma, aunque todavía no lo hemos comparado con la literatura.
{{< /detalle >}}

{{< detalle "Qué son estas cifras y qué no son" >}}
- **Un prototipo FPGA con un núcleo real y quince estaciones de tráfico**, no
  dieciséis núcleos reales. Dieciséis núcleos reales necesitan un dispositivo
  más grande.
- **La carga es un peor caso a propósito:** cada estación de tráfico envía tan
  rápido como el anillo permite. Las cargas reales son más ligeras.
- **Tráfico por corrida:** cuando el trabajo crítico termina antes, la corrida
  es más corta y se cuentan menos mensajes en ella; la tasa del resto del
  anillo no baja. Las ganancias por ciclo en silicio se inflan por unos pocos
  milisegundos de ventana de medición, así que la cifra por ciclo solo la
  damos de simulación (+33 %).
- **El ejemplo del satélite** ilustra un uso. No se ha demostrado en software
  de vuelo.
{{< /detalle >}}

## Qué es

RV128IMAC es un núcleo de procesador RISC-V diseñado y escrito desde cero en VHDL
por Hercoss. Es un procesador de **128 bits**, el doble del ancho de palabra de
los procesadores de 64 bits de las computadoras y teléfonos actuales, y es el
procesador elegido para el **HERCOSS Exxo A1**: el clúster de CPUs del chip son
dieciséis de estos núcleos.

Lo que lo hace distinto no es solo el ancho:

- **Los núcleos se llaman directamente entre sí.** Un programa normal de Linux
  ejecuta una función en otro procesador y recibe la respuesta en 1.35 µs, sin
  driver y sin pasar por el sistema operativo.
- **Su propio anillo de núcleos.** Núcleos y aceleradores comparten un anillo
  propio, ahora escalado para direccionar 64 hilos de hardware, y justo a plena
  carga.
- **Aceleradores de hardware sin drivers.** El primero, un motor SHA-3 / SHAKE,
  atiende a un proceso de Linux a 129 MB/s, unas 140× el mismo algoritmo en
  software en la misma CPU.
- **Un núcleo, tres personalidades:** CPU de 128 bits, CPU de 64 bits o dos CPUs
  de 64 bits.

Todo lo que hay en esta página funciona en un prototipo FPGA real: dos CPUs en
una placa FPGA de nuestro laboratorio, ahora a 75 MHz, ejecutando Linux. **Del primer arranque de Linux a
un SHA-3 en hardware sin driver 140× más rápido que el software: dos semanas, todo
en silicio real.**

## El anillo de núcleos de HERCOSS: un anillo hecho para llamadas {#the-hercoss-core-fabric-a-ring-built-for-calls}

La mayoría de los chips multinúcleo conectan sus núcleos a través de memoria
compartida: un núcleo escribe, el otro consulta o recibe una interrupción, y el
sistema operativo queda en medio. **El anillo de núcleos de HERCOSS es distinto.
Núcleos y aceleradores de hardware se hablan directamente, en hardware, a
velocidad de instrucción**, por un anillo propio.

{{< fig "ring-vs-memory.svg" "Pedir trabajo a otro núcleo: el camino habitual por memoria y sistema operativo, frente al anillo de núcleos de HERCOSS." >}}

{{< fig "ring-concept.svg" "El anillo de núcleos de HERCOSS para el Exxo A1: dieciséis núcleos y sus aceleradores en un anillo; memoria y E/S viajan aparte por NOC_512. Concepto, no a escala." >}}

### Por qué un anillo

Las interconexiones en anillo son simples, baratas en cables y fáciles de cerrar
a frecuencias de reloj altas, justo lo que necesita un chip de 16 núcleos
tolerante a la radiación. Mantener los mensajes en su propio anillo, y el tráfico
de memoria en la red separada [NOC_512](/es/projects/noc-512/), significa que una
llamada entre núcleos nunca espera detrás de una transferencia de memoria.

### Por qué es nuevo

Lo nuevo no es "un anillo". **La novedad es lo que viaja por él:**

- **Llamadas a funciones, peticiones a aceleradores y sus respuestas, todas
  tratadas igual.** El software llama al motor SHA-3 igual que llama a otro
  procesador. Los aceleradores de mañana se conectan al mismo anillo, y el
  software no cambia.
- **Accesible desde software normal con instrucciones sueltas:** sin driver, sin
  buzón en memoria, sin interrupción.
- **Robusto frente a programas que fallan:** una respuesta nunca puede llegar al
  proceso equivocado.
- **Justo por construcción a plena carga.** Nuestras pruebas de estrés mostraron
  que un anillo convencional puede dejar a una estación esperando
  indefinidamente cuando sus vecinas están ocupadas. El anillo de HERCOSS
  **garantiza su turno a cada núcleo y a cada acelerador**, por ocupado que esté
  el anillo. La simulación lo confirma, y ya forma parte de la arquitectura del
  A1.

{{< fig "ring-fair.svg" "Encontrado en nuestras propias pruebas de estrés y corregido en la arquitectura, antes de una sola oblea." >}}

### Escalado al A1: 64 hilos, 16 estaciones

{{< stats >}}
{{< stat "64" "hilos de hardware direccionables: cuatro veces los 16 núcleos del A1" >}}
{{< stat "16" "estaciones en un anillo llevado a saturación (simulación)" >}}
{{< stat "0" "mensajes perdidos, duplicados o desordenados" >}}
{{< stat "5 / 5" "diseños de anillo rotos a propósito detectados por nuestras pruebas" >}}
{{< /stats >}}

- **Mismo silicio, más espacio.** El anillo se rediseñó para direccionar hasta 64
  hilos de hardware, y la nueva versión salió unas **2,900 celdas lógicas más
  pequeña** que la anterior, con el timing aún cumplido con margen.
- **Todo programa existente funciona sin cambios.** No hizo falta recompilar los
  binarios que corrían en el anillo anterior de 8 hilos.
- **Un anillo de 16 estaciones de longitud completa a carga máxima.** Dos núcleos
  de procesador reales corren instrucción por instrucción contra un modelo de
  referencia independiente mientras 14 estaciones de tráfico saturan el anillo a
  su alrededor. Completan una suite de pruebas SHA-3 completa y un benchmark de
  hashing de 64 KiB con **cero divergencias**, y ni un solo mensaje se pierde, se
  duplica o se desordena.
- **El verificador está verificado.** Se construyeron cinco versiones del
  hardware del anillo rotas a propósito: un acuse de recibo perdido, un mensaje
  descartado, un remitente equivocado, una respuesta obsoleta aceptada, un solo
  bit invertido. **El testbench detecta las cinco, cada una por la razón
  correcta.**

{{< detalle "¿Cuánto cuesta el anillo en el peor caso de carga?" >}}
En un anillo saturado por todas las estaciones de tráfico transmitiendo tan
rápido como el anillo permite, algo que ninguna carga real hace, el bucle de
hashing es 2.1× más lento que en un anillo libre (7.4 frente a 3.5 ciclos por cada
8 bytes). Garantizar el turno de cada estación también cuesta algo de
rendimiento máximo en saturación. Publicamos estos números de peor caso porque
son los datos que dimensionan la interconexión del A1, y desde el 27 de noviembre lo medimos en silicio: vea [el software decide quién va primero](#priority).

La versión de 64 hilos pasó la síntesis y el cierre de timing (125.1 mil celdas
lógicas, 83 % del dispositivo, +0.33 ns de holgura más allá de una guarda de
seguridad de 1.0 ns). Un anillo de 17 estaciones funciona en la placa desde el 27 de noviembre.
{{< /detalle >}}

## Un núcleo, tres personalidades

El mismo núcleo se puede configurar de tres formas. Elija una para verla.

{{< modes >}}

## Llamar a otra CPU a velocidad de hardware

En un chip multinúcleo, hacer que otro procesador haga un trabajo normalmente
significa pasar por el sistema operativo: una llamada al sistema, un driver,
memoria compartida y una interrupción. Cada paso cuesta tiempo, y juntos toman de
microsegundos a decenas de microsegundos.

El RV128IMAC añade **XCALL**, una extensión de Hercoss a RISC-V. Un programa
normal de Linux pide a otra CPU que ejecute una función y recibe la respuesta, sin
ningún driver de por medio. El sistema operativo solo decide qué programas pueden
hacerlo.

{{< fig "xcall-latency.svg" "Una llamada completa a otra CPU y de vuelta, 1,352 ns, frente a una llamada al sistema vacía que no hace nada, 6,590 ns." >}}

{{< detalle "¿Qué se está comparando exactamente?" >}}
Ambos números vienen del mismo proceso de Linux en la misma CPU del prototipo
FPGA a 60 MHz. La llamada al sistema es `getppid()`, una de las más baratas que
tiene Linux; el XCALL es un viaje completo de ida y vuelta que ejecuta una
función en la segunda CPU y devuelve su resultado. En simulación RTL la parte de
hardware de la llamada toma 26 ciclos de reloj. La comparación es entre los dos
mecanismos en este núcleo, no una afirmación frente a productos de otros
fabricantes.
{{< /detalle >}}

## Trabajar en paralelo sin esperar

Las llamadas también pueden ser **asíncronas**: un programa inicia varias
llamadas, sigue trabajando y recoge las respuestas después en cualquier orden.
Ambas CPUs calculan al mismo tiempo, y el tiempo total se acerca al ideal.

{{< fig "xcall-async.svg" "Dos factoriales grandes, uno en cada CPU. Corriendo juntos, terminan en el tiempo del más largo." >}}

## Robusto por diseño

Un satélite no se puede reiniciar cada vez que un programa se porta mal, así que
las llamadas están hechas para sobrevivir a los fallos:

- Un programa que falla o se cuelga con llamadas aún en curso lo limpia el
  sistema operativo; la otra CPU no se ve afectada.
- Una respuesta nunca puede llegar al programa equivocado. Lo garantiza el
  hardware, no una convención de software.
- Los programas pueden esperar con un tiempo límite, cancelar una llamada o
  dormir mientras esperan para que su CPU quede libre para otro trabajo.

## Aceleradores sin drivers: SHA-3 en hardware

SHA-3 y SHAKE son la base de los nuevos estándares de criptografía post-cuántica,
ML-KEM (FIPS 203) y ML-DSA (FIPS 204). Para un chip espacial con una vida de diez
años, tenerlos en hardware y accesibles desde software normal es un argumento
fuerte.

En la mayoría de los chips, usar un acelerador significa un driver del kernel,
registros mapeados en memoria, DMA, interrupciones y búferes compartidos:
microsegundos por petición y mucho software. En el RV128IMAC, un proceso normal de
Linux usa el motor SHA-3 **directamente, sin driver**.

{{< stats >}}
{{< stat "129 MB/s" "SHA3-256 desde un proceso de Linux (1 MiB)" >}}
{{< stat "140 MB/s" "en bare metal" >}}
{{< stat "8.2 µs" "para un mensaje corto de 64 bytes, frente a 143 µs en software (×17)" >}}
{{< stat "~8,000" "LUT para todo el motor" >}}
{{< /stats >}}

El motor cubre SHA3-224, -256, -384, -512 y SHAKE128 / 256, una ronda de
Keccak-f[1600] por ciclo de reloj.

### De 33 a 129 MB/s en cinco días

Cada paso se validó en silicio antes de empezar el siguiente.

{{< fig "sha3-journey.svg" "SHA3-256 desde un proceso de Linux en la misma placa a los mismos 60 MHz. Cada barra medida en silicio." >}}

| Fecha | Qué cambió | SHA3-256 en Linux, 1 MiB | frente al software |
|---|---|---|---|
| 21 nov | Motor SHA-3 funcionando en silicio, usado desde Linux sin driver | 33 MB/s | ×54 |
| 22 nov | Solo software | 53–60 MB/s | – |
| 22 nov | Una instrucción nueva en el núcleo | 74.5 MB/s | ×94 |
| 23 nov | La caché de datos aprende a traer la siguiente línea por adelantado | 97.7 MB/s | ×150 |
| 24 nov | Rediseño de timing en la búsqueda de instrucciones: misma velocidad, mucho más margen, menos compuertas | 99.8 MB/s | ×153 |
| 25 nov | Mejoras en el pipeline y la búsqueda de instrucciones | **129.0 MB/s** | ×143 |

La razón bajó de ×153 a ×143 por una buena razón: la misma mejora también hizo
1.39× más rápida la versión en *software*. Por eso medimos el avance en MB/s y en
ciclos, no en la razón.

## Medido, no supuesto

El núcleo lleva sus propios contadores de rendimiento en hardware, y cada
optimización parte de una medición de dónde se van los ciclos, no de una
suposición.

{{< fig "sha3-cycles.svg" "Costo de cada paso de 8 bytes del hash en bare metal: de 7.31 a 3.44 ciclos de reloj, todo medido en silicio." >}}

- **La medición cambió el rumbo del trabajo.** Los contadores mostraron que el
  camino entre el núcleo y el motor casi no cuesta nada. Eso convirtió "una cola
  más grande", que no habría ayudado, en una instrucción nueva (+25 %) y un
  prefetch en la caché de datos (+30 %).
- **Nos corregimos en público.** Una medición anterior atribuía unos dos ciclos
  por paso a que el pipeline esperaba a instrucciones más antiguas. Quitar esa
  espera dio menos de lo previsto. Al investigar más se vio que la mayor parte de
  esos ciclos venía de otro lado: la cola de búsqueda de instrucciones se vaciaba
  con ciertas alineaciones de código. El mismo bucle tardaba 5.15 o 3.28 ciclos
  por paso solo según dónde estuviera en memoria. La corrección hace que la
  alineación no importe y acelera todo el código compacto: en silicio, el SHA-3
  en software en C corrió 1.39× más rápido con ella, y la ruta de hardware 1.29×
  más rápido.
- **Más rápido sin gastar margen de timing.** El paso del prefetch dejó casi sin
  margen de timing (+0.010 ns). El paso siguiente rediseñó la ruta crítica y ganó
  +0.556 ns con 1,300 LUT menos y rendimiento idéntico. El margen de hoy es lo que
  hace posibles las funciones de mañana.

{{< detalle "¿A dónde se van los ciclos restantes?" >}}
Los contadores ya muestran los siguientes pasos. De los 3.44 ciclos por paso de 8
bytes, unos 1.9 son las propias instrucciones, unos 0.9 son espera a la caché de
datos y unos 0.66 son espera para entregar los datos al motor. Hay dos
optimizaciones más identificadas; cada una se medirá en silicio antes de
reportarse.
{{< /detalle >}}

## Un coprocesador de 128 bits que vale la pena

Algunas cargas de trabajo necesitan números mucho mayores que 64 bits:
criptografía, aritmética exacta, matemáticas de navegación de alta precisión. Con
palabras de 128 bits, cada paso maneja el doble de bits.

{{< fig "bignum-128.svg" "Calcular 1000! (un número de 2568 dígitos): el mismo algoritmo, palabras de 64 bits frente a palabras de 128 bits." >}}

La segunda CPU también ejecuta un entorno de programación nativo de 128 bits. Se
pueden definir servicios nuevos en ella **mientras Linux sigue funcionando**, y
Linux puede llamarlos de inmediato, sin recompilar ni reiniciar.

## Resultados en el prototipo FPGA

| Qué | Resultado |
|---|---|
| SHA3-256 desde un proceso de Linux, sin driver (1 MiB) | **129.0 MB/s** frente a 0.90 MB/s en software en la misma CPU: ×143 (×123–×153 según el arranque y el bitstream) |
| SHA3-256, bare metal | 140 MB/s (3.44 ciclos de reloj por cada 8 bytes) |
| Mensaje corto (hash de 64 bytes) | 8.2 µs en hardware frente a 143 µs en software (×17) |
| Llamada a otra CPU y de vuelta (XCALL) | **1.35 µs** (1,352 ns) |
| Llamada al sistema vacía de Linux, como referencia | 6.59 µs (6,590 ns) |
| Matemáticas de números grandes de 128 frente a 64 bits (1000!) | 1.63× más rápido |
| Dos cálculos en paralelo con llamadas asíncronas | 1.60× (ideal 1.61×) |
| Linux 6.6 SMP en dos hilos de hardware de un núcleo | 20 / 20 arranques consecutivos, más 20 / 20 corridas de estrés SMP en el bitstream más reciente |
| Suite de pruebas en placa | 214 / 214 programas autoverificables (RV128, RV64, FreeRTOS, Zephyr, RTEMS, CoreMark, Forth) |
| CoreMark 1.0 (modo de 64 bits) | De 1.89 a 1.92 CoreMark/MHz |
| Coma flotante, precisión simple y doble (IEEE-754) | **140 / 140** programas en silicio; más de 66 millones de vectores bit a bit; 11,908 LUT + 8 DSP; 113 MHz sola |
| Diseño más reciente con FPU, 75 MHz | 119,749 LUT (79.7 % de la FPGA del prototipo) |
| Diseño más reciente: 2 CPUs + motor SHA-3 | 128.0 mil LUT (85 % de la FPGA del prototipo); timing cumplido con una guarda de seguridad de 1.0 ns más +0.444 ns de holgura |

{{< detalle "¿Cuáles son los límites de estos números?" >}}
Vienen de un prototipo FPGA en nuestro laboratorio, medido a 60 MHz; el prototipo corre a 75 MHz desde el 9 de diciembre.
Un chip fabricado tendrá otro reloj, consumo y área; esas cifras aún no se
conocen, y los MB/s absolutos cambiarán en el A1. El ×143 (×153 en un bitstream
anterior) se compara con el algoritmo en software en la misma CPU en orden a
60 MHz, no con productos de otros fabricantes ni con procesadores de escritorio.
La referencia en software varía hasta un 20 % entre arranques según la ubicación
en memoria, así que la aceleración es un rango y cada ganancia se compara dentro
de una misma corrida.

El conjunto de instrucciones de 128 bits se basa en el borrador RV128I de la
especificación RISC-V, que no es un estándar ratificado. XCALL y la interfaz de
aceleradores son extensiones de Hercoss, no parte de RISC-V. No existe en ningún
lado un compilador de C para RISC-V de 128 bits, así que el código de 128 bits se
escribe con herramientas propias de Hercoss; Linux y los sistemas operativos de
tiempo real corren en el modo estándar de 64 bits. Bajo Linux el motor SHA-3 tiene
un solo contexto, así que el proceso de hashing se fija a un núcleo. La suite
completa de 214 programas se corrió por última vez en un bitstream anterior; los
posteriores pasaron las pruebas de estrés de SHA-3, de llamadas y de SMP.
{{< /detalle >}}

## Verificado como un producto

Cada cambio de hardware se revisa **instrucción por instrucción** contra modelos
de referencia independientes (versiones de 128 bits, 64 bits, multinúcleo y con
acelerador) en una regresión de más de veinte capas. Cualquier diferencia en un
resultado, una escritura en memoria o una excepción detiene la prueba. Además:

- **Linux 6.6 arranca idéntico** en hardware y en el modelo, de la ROM de
  arranque al primer programa de usuario.
- **FreeRTOS, Zephyr y RTEMS** corren en cosimulación.
- **Se inyectan retardos de memoria aleatorios** para sacar a la luz errores de
  timing.
- **Tres implementaciones independientes coinciden:** el digest SHA-3 de 1 MiB
  calculado en la placa es idéntico byte a byte al calculado en una PC y a los
  vectores oficiales de FIPS 202.
- **Las pruebas están probadas:** invertir un bit de una constante del algoritmo
  produce 570 errores.

Después, los mismos programas corren en la placa, cada uno con su propio veredicto
de aprobado / fallido.

{{< detalle "¿Encontró errores reales antes del silicio?" >}}
Sí. Una prueba de saturación que empuja el motor al máximo mostró que una cola de
entrada interna se habría desbordado: necesitaba 47 entradas y tenía 32. Antes, el
proceso detectó un reinicio durante una transferencia de memoria que podía colgar
la placa, una interrupción entregada al nivel de privilegio equivocado y una
violación sutil de la especificación que hacía que Linux se colgara solo de vez en
cuando. Cada uno se corrigió, y cada uno tiene ahora una prueba que lo volvería a
detectar.
{{< /detalle >}}

## La arquitectura en breve

| | |
|---|---|
| Conjunto de instrucciones | RISC-V de 128 bits (basado en el borrador RV128I) y RV64IMAC + F/D (precisión simple y doble IEEE-754), elegidos al reiniciar; instrucciones comprimidas; extensiones de Hercoss para llamadas y aceleradores; contadores de rendimiento en hardware |
| Sistema | Privilegios M/S/U, memoria virtual Sv39 con recorrido de tablas de páginas en hardware; OpenSBI + Linux 6.6 SMP; FreeRTOS, Zephyr, RTEMS |
| Pipeline | 5 etapas, en orden; predicción de saltos; multiplicador rápido; cachés de instrucciones y datos con prefetch de la siguiente línea de datos; AXI4 de 128 bits |
| Cachés | Prototipo: 16 KiB + 16 KiB; plan del Exxo A1: 64 KiB de instrucciones, 32 KiB de datos |
| Modo dual | Dos hilos de hardware de 64 bits en una ruta de datos de 128 bits |
| Motor SHA-3 | Keccak-f[1600], una ronda por ciclo; todas las variantes SHA-3 y SHAKE; ~8,000 LUT |
| Coma flotante | Precisión simple y doble, IEEE-754; multiplicación-suma fusionada en 7 ciclos, una por ciclo; división y raíz cuadrada en 3 a 33 ciclos; apagada cuando no se usa |

## Avance en noviembre y diciembre de 2026

| Fecha | Hito |
|---|---|
| Inicios de noviembre | Núcleo de 128 bits desde cero, primeros programas en la FPGA |
| 10 nov | Linux arranca en el núcleo |
| 11 nov | Núcleo más rápido: predicción de saltos, multiplicador rápido, 60 MHz, CoreMark 1.85 / MHz |
| 19 nov | Linux SMP en dos hilos de hardware de un núcleo |
| 20 nov | Dos CPUs; primer XCALL desde un programa de Linux; llamadas asíncronas |
| 21 nov | Llamadas robustas, servicios en vivo, contadores de rendimiento, reinicio seguro del bus |
| 21 nov | **SHA-3 en hardware desde Linux sin driver: 33 MB/s** |
| 22 nov | Instrucción nueva: 74.5 MB/s |
| 23 nov | Prefetch en la caché de datos: 97.7 MB/s, ×150 |
| 24 nov | Rediseño de timing: 99.8 MB/s, ×153, más margen con menos compuertas |
| 25 nov | Mejoras en el pipeline y la búsqueda de instrucciones: **129 MB/s**; C compilado hasta 1.39× más rápido |
| 25 nov | Anillo de núcleos rediseñado para 64 hilos de hardware: nueva versión 2,900 celdas lógicas más pequeña, timing cumplido |
| 26 nov | **Anillo de 16 estaciones a plena carga en simulación**: núcleos reales, cero divergencias, cada estación con su turno garantizado |
| 27 nov | **Anillo de 17 estaciones en silicio a plena carga**: ~9 M de mensajes por corrida, 0 errores; prioridad de servicio fijada por software, trabajo crítico un 36 % antes |
| 30 nov | Capacidad adaptativa en silicio: predicho 19 %, medido 20 % a plena carga |
| 2 dic | **1.9× el tráfico en el mismo anillo**; una cuota garantizada fijada por software: trabajo crítico entre un 17 y un 20 % antes, 0 errores en hasta 14 M de mensajes por corrida |
| 3 dic | Préstamo de créditos del anillo movido a memoria: 6,160 LUT ahorrados a la misma velocidad |
| 5 dic | Etapa de pipeline más profunda en silicio: cerca de 1 ns más de margen |
| 6 dic | FPU completa: más de 66 millones de vectores IEEE-754 bit a bit, 113 MHz sola |
| 7 dic | **Coma flotante de precisión simple y doble en silicio: 140 / 140 programas** |

## Siguiente: de 17 estaciones al A1

**Lo siguiente para la unidad de coma flotante:** una FPU que sirva a dos
hilos de hardware y varias operaciones en curso, usando las etiquetas de
resultado que ya lleva. Cada paso sale solo después de las mismas tres pruebas
que la FPU: coincidencia con la referencia, inyección de fallos y silicio.

**El destino: nuestra meta es el núcleo RISC-V más rápido para criptografía
poscuántica.**

El Exxo A1 coloca **dieciséis núcleos RV128IMAC** con sus aceleradores en el
anillo de núcleos, alrededor de la red [NOC_512](/es/projects/noc-512/) que
lleva la memoria y la E/S. El anillo de longitud completa ya funciona en
silicio; los siguientes pasos:

1. **Pruebas de resistencia de horas** del anillo de 17 estaciones, con cada
   mensaje revisado.
2. **Una prueba de equidad específica para la cuota garantizada**, el
   siguiente punto de verificación, y una explicación de la diferencia entre el
   23 % simulado y el 17 % medido.
3. **Ajustes de prioridad con cargas de software reales**, no solo con el peor
   caso a propósito.
4. **Más núcleos reales en el anillo**, en un dispositivo más grande que la
   placa actual, que la versión de 17 estaciones ya ocupa al 95 %.
5. **Uno o dos anillos para el A1**, decidido con estas mediciones en silicio
   antes de congelar la arquitectura del chip.

{{< fig "a1-cluster.svg" "Clúster de procesadores planeado del HERCOSS Exxo A1. Diagrama conceptual; no a escala." >}}

{{< detalle "¿Qué falta antes de que el A1 use este núcleo?" >}}
El prototipo tiene dos CPUs en silicio, y un anillo de 17 estaciones con un núcleo real y quince estaciones de tráfico funciona a plena carga; dieciséis núcleos reales en un anillo necesitan un dispositivo más grande. Aún faltan las
funciones de tolerancia a la radiación previstas para el A1 y las cachés
más grandes. Y hasta ahora el núcleo solo se ha construido para FPGA: el flujo de
chip (macros de memoria, lógica de prueba, timing y área en silicio) viene
después.
{{< /detalle >}}

*Prototipo en nuestro laboratorio, a 60 MHz hasta el 8 de diciembre de 2026 y a 75 MHz desde entonces. Cifras medidas en silicio salvo indicación.*

Preguntas, colaboración o inversión:
[adrian@hercoss.com](mailto:adrian@hercoss.com) ·
[Invertir en Hercoss →](/es/invest/)
