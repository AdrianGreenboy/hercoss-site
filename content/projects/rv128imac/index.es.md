---
title: "RV128IMAC: el núcleo del Exxo A1"
layout: rv128
weight: 2
estado: "Funciona en silicio FPGA · Núcleo de procesador del HERCOSS Exxo A1"
seotitle: "RV128IMAC: núcleo de procesador RISC-V de 128 bits para cómputo espacial — Hercoss"
summary: "RISC-V de 128 bits, construido desde cero en Europa. Un núcleo funciona como CPU de 128 bits, como CPU de 64 bits o como dos CPUs de 64 bits; un programa de Linux llama a una función en otra CPU en 1.35 µs y calcula hashes con SHA-3 en hardware a 129 MB/s, unas 140× el software, sin driver. Desde el 27 de noviembre, una versión de 17 estaciones de su anillo de núcleos funciona en silicio, con la prioridad de servicio fijada por software en ejecución. Desde el 2 de diciembre el anillo transporta 1.9 veces el tráfico en silicio, y una cuota garantizada fijada por software sigue permitiendo que el núcleo crítico termine entre un 17 y un 20 % antes. Es el procesador en el corazón del HERCOSS Exxo A1."
datos:
  - "RISC-V de 128 bits"
  - "SHA-3 a 129 MB/s, sin driver"
  - "Llamada entre CPUs en 1.35 µs"
  - "Linux 6.6 SMP"
  - "214 / 214 en silicio"
  - "Anillo de 17 estaciones en silicio"
  - "Prioridad fijada por software"
  - "Capacidad adaptativa en silicio: −20 % a plena carga"
  - "1.9× tráfico en silicio, trabajo crítico −17 a −20 %"
---

{{< stats >}}
{{< stat "129 MB/s" "SHA3-256 desde un proceso normal de Linux, sin driver" >}}
{{< stat "×143" "más rápido que el mismo algoritmo en software en la misma CPU" >}}
{{< stat "1.35 µs" "un programa de Linux llama a una función en otra CPU, ~5× más rápido que una llamada al sistema vacía" >}}
{{< stat "214 / 214" "programas autoverificables pasan en silicio" >}}
{{< /stats >}}

{{< aviso "En proceso de patente" >}}
El anillo de núcleos y las innovaciones de esta página están en proceso de
patente. Esta página muestra lo que logran y por qué importan; cómo funcionan por
dentro se publicará cuando ese proceso lo permita.
{{< /aviso >}}

## Nuevo, 2 de diciembre: el doble de tráfico, y el núcleo crítico sigue llegando primero {#guaranteed}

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

## Nuevo, 30 de noviembre: predicho 19 %, medido 20 %, en silicio {#adaptive}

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

## Nuevo, 27 de noviembre: el software decide quién va primero {#priority}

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
una placa AMD Versal a 60 MHz, ejecutando Linux. **Del primer arranque de Linux a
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

| Paso | Fecha | Qué cambió | SHA3-256 en Linux, 1 MiB | frente al software |
|---|---|---|---|---|
| P9 | 21 nov | Motor SHA-3 funcionando en silicio, usado desde Linux sin driver | 33 MB/s | ×54 |
| P9b | 22 nov | Solo software | 53–60 MB/s | – |
| P10 | 22 nov | Una instrucción nueva en el núcleo | 74.5 MB/s | ×94 |
| P11 | 23 nov | La caché de datos aprende a traer la siguiente línea por adelantado | 97.7 MB/s | ×150 |
| P12 | 24 nov | Rediseño de timing en la búsqueda de instrucciones: misma velocidad, mucho más margen, menos compuertas | 99.8 MB/s | ×153 |
| P13b | 25 nov | Mejoras en el pipeline y la búsqueda de instrucciones | **129.0 MB/s** | ×143 |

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
| CoreMark 1.0 (modo de 64 bits) | 1.85 CoreMark/MHz (aún no medido de nuevo en el bitstream más reciente) |
| Diseño más reciente (p13b): 2 CPUs + motor SHA-3 | 128.0 mil LUT (85 % del VE2302); timing cumplido con una guarda de seguridad de 1.0 ns más +0.444 ns de holgura |

{{< detalle "¿Cuáles son los límites de estos números?" >}}
Vienen de un prototipo FPGA que corre a 60 MHz en un AMD Versal AI Edge VE2302.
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
| Conjunto de instrucciones | RISC-V de 128 bits (basado en el borrador RV128I) y RV64IMAC, elegidos al reiniciar; instrucciones comprimidas; extensiones de Hercoss para llamadas y aceleradores; contadores de rendimiento en hardware |
| Sistema | Privilegios M/S/U, memoria virtual Sv39 con recorrido de tablas de páginas en hardware; OpenSBI + Linux 6.6 SMP; FreeRTOS, Zephyr, RTEMS |
| Pipeline | 5 etapas, en orden; predicción de saltos; multiplicador rápido; cachés de instrucciones y datos con prefetch de la siguiente línea de datos; AXI4 de 128 bits |
| Cachés | Prototipo: 16 KiB + 16 KiB; plan del Exxo A1: 64 KiB de instrucciones, 32 KiB de datos |
| Modo dual | Dos hilos de hardware de 64 bits en una ruta de datos de 128 bits |
| Motor SHA-3 | Keccak-f[1600], una ronda por ciclo; todas las variantes SHA-3 y SHAKE; ~8,000 LUT |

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

## Siguiente: de 17 estaciones al A1

El Exxo A1 coloca **dieciséis núcleos RV128IMAC** con sus aceleradores en el
anillo de núcleos, alrededor de la red [NOC_512](/es/projects/noc-512/) que
lleva la memoria y la E/S. El anillo de longitud completa ya funciona en
silicio; los siguientes pasos:

1. **Pruebas de resistencia de horas** del anillo de 17 estaciones, con cada
   mensaje revisado.
2. **Una prueba de equidad específica para la cuota garantizada**, el
   siguiente punto de verificación, y una explicación de la diferencia entre el
   23 % simulado y el 17 % medido.
2. **Ajustes de prioridad con cargas de software reales**, no solo con el peor
   caso a propósito.
3. **Más núcleos reales en el anillo**, en un dispositivo más grande que la
   placa actual, que la versión de 17 estaciones ya ocupa al 95 %.
4. **Uno o dos anillos para el A1**, decidido con estas mediciones en silicio
   antes de congelar la arquitectura del chip.

{{< fig "a1-cluster.svg" "Clúster de procesadores planeado del HERCOSS Exxo A1. Diagrama conceptual; no a escala." >}}

{{< detalle "¿Qué falta antes de que el A1 use este núcleo?" >}}
El prototipo tiene dos CPUs en silicio, y un anillo de 17 estaciones con un núcleo real y quince estaciones de tráfico funciona a plena carga; dieciséis núcleos reales en un anillo necesitan un dispositivo más grande. Aún faltan las
funciones de endurecimiento contra radiación previstas para el A1 y las cachés
más grandes. Y hasta ahora el núcleo solo se ha construido para FPGA: el flujo de
chip (macros de memoria, lógica de prueba, timing y área en silicio) viene
después.
{{< /detalle >}}

*Prototipo en AMD Versal a 60 MHz. Cifras medidas en silicio salvo indicación.
En proceso de patente.*

Preguntas, colaboración o inversión:
[adrian@hercoss.com](mailto:adrian@hercoss.com) ·
[Invertir en Hercoss →](/es/invest/)
