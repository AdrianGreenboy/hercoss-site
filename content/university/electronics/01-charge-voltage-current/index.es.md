---
title: "Carga, voltaje y corriente"
lesson: 1
seotitle: "Lección 1: Carga, voltaje y corriente — HERCOSS University"
summary: "Qué se mueve de verdad en un cable, qué son un voltio y un amperio, por qué un circuito tiene que estar cerrado, y tu primer circuito, una linterna, simulado en ngspice."
prereq: "Ninguno. Basta con curiosidad y un navegador."
quiz:
  - q: "Un multímetro marca 4.5 V. ¿Qué ha medido exactamente?"
    options:
      - "Cuánta electricidad hay guardada en un punto del circuito."
      - "La diferencia entre dos puntos: el que toca la punta roja y el que toca la punta negra."
      - "Cuántos electrones pasan por el medidor cada segundo."
    answer: 1
    why: "Un voltaje siempre es entre dos puntos. Un punto solo no tiene voltaje; se lo damos al acordar una referencia, la tierra."
  - q: "Circulan 0.3 A durante 2 ms. ¿Cuánta carga ha pasado?"
    options:
      - "0.6 mC (0.0006 culombios)"
      - "0.15 C"
      - "6 C"
    answer: 0
    why: "Carga = corriente × tiempo = 0.3 C/s × 0.002 s = 0.0006 C. Es justo el 5.999e-04 que imprimió el simulador para `charge` en el laboratorio."
  - q: "En un lazo de pila, interruptor y lámpara, antes de la lámpara circulan 300 mA. ¿Cuánto sale de la lámpara?"
    options:
      - "Menos, porque la lámpara gasta parte de la corriente."
      - "300 mA. La lámpara convierte energía en luz y calor, pero cada carga que entra también sale."
      - "Cero: la lámpara la gasta toda."
    answer: 1
    why: "La carga no se gasta. En un solo lazo la misma corriente pasa por todas las partes. Lo que toma la lámpara es energía, que es lo que mide el voltaje."
  - q: "¿Qué aporta la pila al circuito?"
    options:
      - "Los electrones: sin la pila el cable estaría vacío."
      - "El empuje (energía) que hace moverse a las cargas que ya están en el cable."
      - "Corriente guardada dentro, como el agua en una botella."
    answer: 1
    why: "Un cable de cobre está lleno de electrones libres esté conectada una pila o no. La pila aporta el empuje, el voltaje, que los pone a circular por el lazo."
  - q: "En la animación de los escalones, la punta roja está en 0 y la negra en c. ¿Qué marca el medidor?"
    options:
      - "4.5 V"
      - "0 V"
      - "−4.5 V"
    answer: 2
    why: "El medidor muestra V(roja) − V(negra) = 0 − 4.5 V = −4.5 V. Intercambiar las puntas solo cambia el signo."
---

## La idea

Todo lo electrónico, desde una linterna hasta los chips que diseña HERCOSS,
funciona con tres ideas: **carga**, **corriente** y **voltaje**. Todas las
lecciones siguientes se apoyan en ellas, así que esta va con calma y no usa ni
una fórmula que no puedas comprobar de cabeza.

La versión corta:

- La **carga** es lo que se mueve: en un cable de metal, electrones.
- La **corriente** es cuánta carga pasa por un punto cada segundo.
- El **voltaje** es el empuje que la hace moverse, y siempre se mide **entre
  dos puntos**.

**Por qué importa en un sistema real.** En un satélite no hay nadie que cambie
un fusible o mueva un cable. Cada placa que vuela la diseñó alguien que sabía,
para cada cable, cuánta corriente lleva y a qué voltaje está. Ahí termina este
curso, y empieza aquí.

## La carga: lo que se mueve

La materia está hecha de átomos, y los átomos contienen **electrones**
negativos y un núcleo positivo. En la mayoría de los materiales los electrones
están bien sujetos. En los metales, como el cobre, algunos pueden pasar
libremente de un átomo a otro. Por eso un cable de cobre está **lleno de
electrones libres, siempre**, esté conectado a algo o no.

La carga se mide en **culombios (C)**. Un electrón lleva una carga diminuta,
unos 1.6 × 10⁻¹⁹ C, así que un culombio son aproximadamente **6 × 10¹⁸
electrones**, seis trillones.

## La corriente: cuánta carga pasa por segundo

Elige un punto de un cable y cuenta la carga que pasa por él en un segundo. Eso
es la **corriente**, que se mide en **amperios (A)**:

**1 amperio = 1 culombio por segundo.**

Pruébalo: cierra el interruptor, cambia la pila y mira la corriente y la carga
por segundo.

{{< anim name="flashlight" caption="Una linterna: pila, interruptor y lámpara. Los puntos son cargas que siempre están en el cable; al cerrar el interruptor, la pila puede empujarlas por el lazo. Más voltaje, más corriente, lámpara más brillante." >}}

Tres cosas que observar en la animación:

1. **Los puntos están ahí antes de cerrar el interruptor.** La pila no llena
   el cable de cargas; empuja las que ya hay.
2. **La corriente es la misma en todo el lazo.** Las cargas no se gastan en la
   lámpara: salen tantas como entran. Lo que toma la lámpara es **energía**,
   que convierte en luz y calor.
3. **Abre el interruptor y todo se detiene a la vez,** en todas las partes del
   lazo. Una corriente necesita un **circuito cerrado**, un camino completo
   desde un borne de la pila de vuelta al otro.

**¿En qué sentido circula la corriente?** Mucho antes de descubrirse los
electrones se acordó que la corriente va de **+ a −**. Hoy sabemos que en un
cable los electrones se mueven al revés, de − a +. Las dos descripciones dan
exactamente los mismos resultados, y todos los esquemas, hojas de datos y
simuladores usan el acuerdo antiguo, llamado **corriente convencional**.
Nosotros también. Pulsa "Ver electrones" para ver la diferencia: los puntos
dan la vuelta y nada más cambia.

## El voltaje: el empuje, entre dos puntos

Una pila tiene dos bornes. La química de su interior empuja carga de un borne
al otro, y eso deja una diferencia entre ellos, como la diferencia de altura
entre dos escalones. Esa diferencia es el **voltaje**, que se mide en
**voltios (V)**.

La palabra clave es **entre**. Un voltaje nunca está "en" un sitio; siempre es
la diferencia entre dos puntos. Para que los dibujos y las medidas sean más
sencillos, elegimos un punto del circuito como referencia y lo llamamos
**tierra**, o **0 V**. Cuando alguien dice "este punto está a 3 V", quiere
decir "3 V por encima de tierra".

Un multímetro lo hace muy concreto. Tiene **dos** puntas y muestra el voltaje
de la roja menos el voltaje de la negra. Muévelas:

{{< anim name="volt-stairs" caption="Tres pilas de 1.5 V apiladas como escalones, con una lámpara entre los extremos. El multímetro siempre muestra V(roja) − V(negra). Con Mayús + clic en un nodo mueves la punta negra." >}}

- Entre tierra y lo más alto, las tres pilas se suman: **4.5 V**.
- Entre a y c hay dos pilas: **3 V**, estén donde estén.
- Las dos puntas en el mismo punto: **0 V**, siempre.
- Intercambia las puntas y el número se vuelve negativo. Nada cambió en el
  circuito; solo hiciste la pregunta al revés.

## Señal rápida, electrones lentos

Esto sorprende a casi todo el mundo. En un cable de cobre de 1 mm² que lleva
1 A, los electrones avanzan a unos **0.07 mm por segundo**, mucho más despacio
que un caracol. Y aun así la lámpara se enciende en cuanto pulsas el
interruptor.

La razón es que el cable ya está lleno. Aprieta un extremo de una manguera
llena de agua y el agua sale por el otro al instante, aunque ninguna gota haya
recorrido toda la manguera. En un cable, el **empuje** viaja a una fracción
grande de la velocidad de la luz; las cargas apenas se mueven.

En una placa de circuito impreso, una señal recorre unos **15 cm por
nanosegundo**. Parece instantáneo, pero cuando HERCOSS diseña un enlace que
transporta 1.6 terabits por segundo, unos pocos centímetros de cobre contienen
varios bits a la vez. La lección 16 trata justo de eso.

## Números reales

| Qué | Voltaje | Corriente |
|---|---|---|
| Pila AA | 1.5 V | hasta 1 A aproximadamente |
| Puerto USB | 5 V | de 0.5 A a 3 A (más con carga rápida) |
| Batería de coche | 12 V | cientos de amperios al arrancar |
| Enchufe en Europa | 230 V (alterna) | unos pocos amperios por aparato |
| Un LED rojo | unos 2 V | unos 10 a 20 mA |
| El núcleo de un procesador moderno | menos de 1 V | de decenas a cientos de amperios |

La última fila no es una errata. Los chips funcionan a voltajes muy bajos para
desperdiciar menos energía, y eso significa que necesitan corrientes enormes
para hacer su trabajo. Meter 100 A en un chip sin que el voltaje se hunda es el
tema de la lección 17.

**Prefijos que verás en todas partes:**

| Prefijo | Símbolo | Factor | Ejemplo |
|---|---|---|---|
| kilo | k | 1,000 | 1 kV = 1,000 V |
| mili | m | 1/1,000 | 300 mA = 0.3 A |
| micro | µ | 1/1,000,000 | 5 µA, un sensor dormido |
| nano | n | 1/1,000,000,000 | 1 ns, lo que tarda una señal en cruzar 15 cm de placa |

## El laboratorio: tu primera simulación

Los ingenieros no construyen un circuito para saber si funciona; primero lo
**simulan**. En este curso usamos **ngspice**, un simulador libre que desciende
de SPICE, el programa que lleva comprobando circuitos desde los años 70.

Para SPICE, un circuito es un **netlist**: un archivo de texto donde cada línea
es un componente y los puntos, llamados **nodos**, que conecta. Aquí tienes la
linterna de la animación como netlist, y lo que ngspice imprimió al ejecutarlo.

{{< spice-lab cir="flashlight.cir" lab="flashlight.json" >}}

**El netlist, línea por línea**

- **Líneas 1–4** empiezan con `*`: son comentarios. SPICE los ignora, y la
  primera línea siempre se toma como título.
- **Línea 6** es la pila. `Vbat` es su nombre (la `V` la convierte en una
  fuente de voltaje), `bat` y `0` son los dos nodos que conecta, y `DC 4.5`
  dice que mantiene **4.5 V entre ellos**. El nodo `0` siempre es tierra.
- **Línea 7** es el interruptor `S1`, entre el nodo `bat` y el nodo `lamp`. Lo
  controla el voltaje entre `ctrl` y `0`.
- **Línea 8** es la lámpara, `Rlamp`, entre `lamp` y tierra. Por ahora se
  comporta como una resistencia fija de 15 Ω; la lección 2 explica qué
  significa eso.
- **Línea 9** es la "mano": un voltaje que sube a 1 en 1 ms y vuelve a 0 en
  3 ms, y cierra el interruptor durante 2 ms.
- **Línea 11** describe el interruptor: se cierra por encima de 0.5 V, tiene
  0.01 Ω cerrado y 1 GΩ (mil millones de ohmios) abierto.
- **Líneas 13–21** le dicen a ngspice qué hacer. `tran 5u 4m` simula 4 ms en
  pasos de 5 µs. Las líneas `meas` leen valores del resultado: el voltaje de la
  lámpara y la corriente a los 2 ms (interruptor cerrado) y a los 0.5 ms
  (abierto), y la **carga** total que circuló. `wrdata` guarda las curvas que
  ves en la gráfica.

**Lo que dice el simulador**

- **`i_on = 2.998e-01`**: con el interruptor cerrado circulan 0.2998 A, unos
  **300 mA**. Es el mismo número que muestra la animación con 4.5 V.
- **`v_lamp_on = 4.497`**: casi todos los 4.5 V de la pila están en la lámpara.
  Los 3 mV que faltan están en el interruptor cerrado, que no es perfecto del
  todo.
- **`i_off = 4.5e-09`**: con el interruptor abierto, 4.5 nA, unas
  milmillonésimas de amperio, siguen colándose por los mil millones de ohmios
  del interruptor. En electrónica, "apagado" casi siempre significa "muy
  pequeño", no cero.
- **`charge = 5.999e-04`**: en total pasaron 0.0006 C. Compruébalo: 0.3 A
  durante 2 ms son 0.3 × 0.002 = 0.0006 C. **Carga = corriente × tiempo**,
  medido.

Pasa el ratón por la gráfica para leer los valores en cualquier instante: las
dos curvas saltan en cuanto se cierra el interruptor y caen en cuanto se abre.

El segundo netlist es la escalera de pilas de la animación. Aquí ngspice hace
un análisis de **punto de operación** (`op`): calcula una vez el voltaje de
cada nodo, sin tiempo.

{{< spice-lab cir="cells.cir" lab="cells.json" >}}

`v(a)`, `v(b)` y `v(c)` son los voltajes de cada nodo **sobre tierra**: 1.5, 3
y 4.5 V. `v(c,a)` es el voltaje **entre** c y a: 3 V, justo lo que mostraba el
multímetro. Y `-i(v1)` dice que salen 0.3 A de las pilas, lo mismo que en la
linterna, porque son los mismos 4.5 V en la misma lámpara.

**Ejecútalo tú.** ngspice es libre para Linux, Windows y macOS. Guarda un
netlist en un archivo y ejecuta `ngspice -b flashlight.cir`; la salida
coincidirá con la de arriba.

## Ejercicio

{{< exercise "Tu turno: pilas y carga" >}}
1. La batería de un teléfono pone **4000 mAh** (miliamperios-hora): puede dar
   4000 mA durante una hora. ¿Cuántos culombios son? Si el teléfono consume de
   media 0.5 A, ¿cuánto dura la batería?
2. Cambia la línea 6 del netlist de la linterna a una pila de 9 V. **Antes** de
   ejecutarlo, predice la corriente con el interruptor cerrado y la carga que
   circula en los 2 ms. Después ejecútalo y compara.
{{< /exercise >}}

{{< detalle "Solución" >}}
1. 4000 mAh = 4 A × 3600 s = **14,400 C**. A 0.5 A: 4 Ah ÷ 0.5 A = **8 horas**.
   Fíjate en que los mAh miden **carga**, no corriente: son corriente × tiempo.
2. El doble de voltaje en la misma lámpara da el doble de corriente:
   **600 mA**, y el doble de carga en el mismo tiempo: 0.6 A × 0.002 s =
   **1.2 mC**. ngspice imprime `i_on = 5.996e-01` y `charge = 1.19982e-03`.
{{< /detalle >}}

## Errores típicos

- **"El voltaje en este punto".** Un voltaje siempre es entre dos puntos. Si
  solo se nombra uno, el otro es tierra; dilo, o mide con la punta negra en
  tierra.
- **"La lámpara gasta la corriente".** No: en un lazo la corriente es la misma
  en todas partes. La lámpara toma energía, no carga.
- **Confundir mA y A.** 300 mA son 0.3 A, no 300 A. Escribe la unidad junto a
  cada número, siempre.
- **Leer los mAh como una corriente.** Una batería de 4000 mAh no da 4000 mA;
  guarda una **carga** que dura una hora a esa corriente.
- **Olvidar el camino de vuelta.** Un cable de la pila a la lámpara no basta:
  sin el camino de regreso al otro borne no circula corriente.

## Quiz

{{< quiz >}}

## Lo que viene

En la lección 2, **Ley de Ohm y potencia**, descubrimos qué decide cuánta
corriente circula: la **resistencia**. Verás por qué la lámpara consumía
exactamente 300 mA, por qué se calienta una resistencia y cuánta energía guarda
de verdad una pila.
