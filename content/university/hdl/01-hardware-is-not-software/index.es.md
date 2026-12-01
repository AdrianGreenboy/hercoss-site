---
title: "El hardware no es software"
lesson: 1
seotitle: "Lección 1: El hardware no es software — HERCOSS University"
summary: "Por qué el código que describe un chip se comporta distinto a un programa, qué es una puerta lógica, y tu primer circuito, un semisumador, escrito en VHDL, Verilog y SystemVerilog y comprobado con un simulador."
prereq: "Ninguno. Basta con curiosidad y un navegador."
quiz:
  - q: "En el semisumador en VHDL se intercambian las líneas 15 y 16. ¿Qué cambia en el circuito?"
    options:
      - "Ahora el acarreo se calcula antes que la suma."
      - "Nada. Las dos líneas describen hardware que existe al mismo tiempo."
      - "El diseño deja de compilar."
    answer: 1
    why: "Las asignaciones concurrentes describen cables y puertas, no pasos. Su orden en el archivo no significa nada para el hardware."
  - q: "¿Qué da un semisumador con a = 1 y b = 1?"
    options:
      - "sum = 1, carry = 1"
      - "sum = 0, carry = 0"
      - "sum = 0, carry = 1"
    answer: 2
    why: "1 + 1 = 2, que en binario es `10`: el bit de suma es 0 y el de acarreo es 1."
  - q: "¿Qué palabra clave hace que una salida en Verilog siga a sus entradas de forma continua?"
    options:
      - "`assign`"
      - "`initial`"
      - "`module`"
    answer: 0
    why: "`assign` es una asignación continua: un trozo de cableado siempre activo. `initial` se ejecuta una vez, y solo en simulación."
  - q: "¿Por qué el testbench no tiene puertos?"
    options:
      - "Porque los puertos son opcionales en cualquier diseño."
      - "Porque es todo el mundo alrededor del diseño: no hay nada fuera de él."
      - "Porque el simulador los añade solo."
    answer: 1
    why: "El testbench es lo más alto de la simulación. Crea las señales de entrada, observa las salidas y nunca se convierte en hardware."
  - q: "En VHDL, ¿qué símbolo asigna un valor a una señal?"
    options:
      - "`=`"
      - "`:=`"
      - "`<=`"
    answer: 2
    why: "`<=` maneja una señal. `=` compara dos valores, y `:=` asigna a variables y constantes."
---

## La idea

Un programa es una lista de instrucciones. Un procesador las lee **una tras
otra**: primero la línea 1, luego la 2, luego la 3.

Un chip no es una lista. Es un **circuito**: millones o miles de millones de
interruptores diminutos, transistores, conectados formando puertas lógicas.
Todos existen al mismo tiempo y todos trabajan **al mismo tiempo**. Cuando una
entrada cambia, todas las puertas conectadas a ella reaccionan a la vez.

Un **lenguaje de descripción de hardware (HDL)** es una forma de describir ese
circuito en texto. Parece código, pero se parece más a un plano: cada línea
dice *"este cable está conectado a la salida de esa puerta"*. Una herramienta
llamada **sintetizador** convierte el texto en puertas reales, y un
**simulador** te deja probarlo en tu computadora antes de que exista ningún
chip.

**Por qué importa en un chip real.** En un satélite no hay nadie que pulse un
botón de reset. El circuito que describes es literalmente lo que vuela, así que
tienes que entender exactamente qué hardware crea tu código. Ese es el sentido
de todo este curso, y la última lección muestra cómo los chips como los que
diseña HERCOSS siguen funcionando cuando los golpea la radiación.

## Dos puertas bastan para empezar

Una **puerta lógica** recibe bits (0 o 1) y produce un bit:

- **AND** da 1 solo si **las dos** entradas son 1.
- **XOR** ("o exclusiva") da 1 si las entradas son **distintas**.

Pon una de cada una al lado de la otra, aliméntalas con las mismas dos entradas
y tienes un **semisumador**: el circuito que suma dos números de un bit. La XOR
da el bit de **suma** (`sum`) y la AND el de **acarreo** (`carry`). Pruébalo:

{{< anim name="half-adder" caption="Un semisumador. Pulsa A o B: las dos puertas reaccionan en el mismo instante, no una después de la otra." >}}

| a | b | sum (a XOR b) | carry (a AND b) | en decimal |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 + 0 = 0 |
| 0 | 1 | 1 | 0 | 0 + 1 = 1 |
| 1 | 0 | 1 | 0 | 1 + 0 = 1 |
| 1 | 1 | 0 | 1 | 1 + 1 = 2, escrito `10` |

## Lo mismo a lo largo del tiempo

Los ingenieros leen los circuitos como **diagramas de tiempos**: una línea por
señal, el tiempo avanzando de izquierda a derecha, arriba es 1 y abajo es 0.
Este es el diagrama que produjo el simulador al probar las cuatro combinaciones
de entrada, 10 ns cada una. Pasa el ratón por encima para leer los valores en
cualquier momento.

{{< wave src="waves.json" caption="Simulación del semisumador: a y b recorren 00, 01, 10, 11. sum está arriba cuando son distintas, carry solo cuando las dos están arriba. Grabado con GHDL." >}}

## El código, línea por línea

Aquí está el semisumador en los tres lenguajes. Elige una pestaña; todos los
bloques de código de esta página siguen tu elección.

{{< hdl-tabs "half_adder" >}}

**VHDL, línea por línea**

- **Líneas 1–2** cargan la biblioteca estándar que define `std_logic`, el tipo
  de un solo cable. Casi todos los archivos VHDL empiezan así.
- **Línea 4** empieza la **entity**: el exterior del circuito, como las patas de
  un chip. Nada sobre lo que pasa dentro.
- **Líneas 5–10** listan los **puertos**. `a` y `b` **entran** (`in`), `sum` y
  `carry` **salen** (`out`), cada uno un cable de tipo `std_logic`.
- **Línea 13** empieza la **architecture**: lo que hay dentro. Un diseño puede
  tener varias; esta se llama `rtl` (register-transfer level, el nombre habitual
  para hardware que se puede construir).
- **Línea 15** dice: *el cable `sum` es siempre la XOR de `a` y `b`.* El signo
  `<=` significa "está manejado por".
- **Línea 16** dice lo mismo para `carry` con una puerta AND.

La clave: **las líneas 15 y 16 no son pasos.** Intercámbialas y obtienes
exactamente el mismo circuito, porque describen dos puertas que existen una al
lado de la otra.

**Verilog y SystemVerilog, qué cambia**

- **Línea 1**, `` `timescale 1ns/1ps ``, le dice al simulador qué significa `#10`
  en el testbench: 10 nanosegundos.
- **Líneas 2–7** son la cabecera del **module**. Verilog pone el exterior
  (puertos) y el interior en un solo bloque, donde VHDL usa una entity y una
  architecture.
- Los puertos son `wire` en Verilog y `logic` en SystemVerilog. `logic` es el
  tipo más nuevo y sencillo; verás por qué en la lección 2.
- **Líneas 8–9** usan `assign`, una **asignación continua**: como el `<=` de
  VHDL, es una conexión permanente, no una instrucción. `^` es XOR y `&` es AND.

## El laboratorio

Un diseño solo no hace nada; hace falta un **testbench**: un segundo trozo de
código que hace de mundo exterior. Pone las entradas, espera y compara las
salidas con la tabla de verdad. Abre abajo el archivo del testbench para leerlo
y mira lo que imprimió el simulador al ejecutarlo.

{{< hdl-lab design="half_adder" tb="tb_half_adder" lab="lab.json" >}}

## Ejercicio

{{< exercise "Tu turno: un semirrestador" >}}
Un **semirrestador** calcula `a − b` para dos bits. Tiene dos salidas: `diff`,
que es 1 cuando las entradas son distintas, y `borrow`, que es 1 solo cuando
`a = 0` y `b = 1`.

Copia el semisumador, cámbiale el nombre a `half_subtractor` y modifica las dos
asignaciones. Pista: necesitas XOR, AND y NOT (`not a` en VHDL, `~a` en
Verilog). Cuando el laboratorio se abra con las cuentas de alumno, un testbench
oculto comprobará tu respuesta y te dirá **PASS** o **FAIL**.
{{< /exercise >}}

## Errores típicos

- **Leer el código de hardware como un programa.** "Primero la suma, luego el
  acarreo" es incorrecto. Cada asignación es un trozo de circuito siempre
  encendido.
- **Olvidar las líneas 1–2 en VHDL.** Sin `library ieee; use
  ieee.std_logic_1164.all;` el tipo `std_logic` no existe y el compilador se
  detiene.
- **Usar `=` para asignar en VHDL.** `=` compara; `<=` maneja una señal.
- **Mezclar archivos con y sin `` `timescale `` en Verilog.** Icarus avisa de que
  algunos módulos no tienen unidad de tiempo. Pon la misma línea al principio de
  cada archivo.
- **Manejar un `wire` de Verilog desde un bloque `initial`, o un `reg` con
  `assign`.** Los dos tipos de señal tienen reglas distintas. El `logic` de
  SystemVerilog elimina casi toda esta trampa.

## Quiz

{{< quiz >}}

## Lo que viene

En la lección 2, **Anatomía de un diseño**, abrimos la caja: entities y
architectures, modules, puertos y los tipos `std_logic`, `wire`, `reg` y
`logic`, y por qué elegir el equivocado es el error de principiante más común.
