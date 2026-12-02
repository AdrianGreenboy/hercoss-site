---
title: "Ethernet 1.6T: 780 millones de palabras de código, cero errores silenciosos"
layout: article
weight: 6
estado: "Estructura de 16 carriles y motor de corrección rehecho en silicio · receptor 1.6T completo verificado de extremo a extremo en emulación · patente en proceso"
hidecover: true
seotitle: "Núcleo IP Ethernet MAC, PCS y FEC de 1.6 Tb/s, europeo y propio — Hercoss"
summary: "La capa de enlace Ethernet de 1.6 Tb/s propia de Hercoss para el HERCOSS Exxo A1. El receptor 1.6T completo de dos flujos, con corrección de errores, está verificado de extremo a extremo: en más de 780 millones de palabras de código y 62 mil millones de bloques de datos nunca entregó datos corruptos como buenos. Una nueva arquitectura de receptor (patente en proceso) redujo 1,660 veces en tres días las palabras de código que no pudo atender a tiempo, con el mismo número de decodificadores, y la configuración recomendada no perdió ninguna en 464 millones en el punto de diseño, incluido el modelo de ráfagas del IEEE, y ninguna con un 10 % más de errores de línea. El motor de corrección rehecho ya está de vuelta en silicio: una hora, 108 mil millones de palabras de código, cero errores. La estructura de 16 carriles ha funcionado en silicio a 326.4 Gb/s durante más de un billón de palabras sin una sola diferencia."
datos:
  - "780 M+ palabras de código, 0 errores silenciosos"
  - "Ninguna perdida en 464 M en el punto de diseño, con ráfagas del IEEE"
  - "×1,660 en tres días, mismos decodificadores"
  - "108 mil mill. de palabras, 0 errores (silicio, 1 dic)"
  - "16 carriles en silicio: 326.4 Gb/s"
  - "Idéntico bit a bit a los vectores IEEE 802.3"
---

{{< stats >}}
{{< stat "780 M+" "palabras de código por el enlace 1.6T completo en emulación; nunca un bloque corrupto entregado como bueno" >}}
{{< stat "0 en 464 M" "palabras de código perdidas por la configuración recomendada en el punto de diseño, en cinco canales de error, incluido el modelo de ráfagas del IEEE (emulación)" >}}
{{< stat "×1,660" "menos palabras de código sin atender a tiempo, en tres días, con el mismo número de decodificadores (emulación)" >}}
{{< stat "108 mil M" "palabras de código en una hora con el motor de corrección rehecho, en silicio, cero errores" >}}
{{< /stats >}}

{{< aviso "En proceso de patente" >}}
La arquitectura del receptor de corrección de errores es nueva, y su patente
está en proceso. Esta página muestra lo que logra el núcleo; los detalles de la
tecnología se reservan hasta que ese proceso lo permita.
{{< /aviso >}}

## Nuevo, 2 de diciembre: 780 millones de palabras de código, cero errores silenciosos

{{< fig "eth-evidence.es.svg" "Dos tipos de evidencia, por separado: lo que corrió en silicio y lo que se estableció en simulación y en emulación compilada del diseño real." >}}

Todo lo que sigue está medido. Mantenemos visiblemente separados dos tipos de
evidencia: lo que corrió **en silicio**, en una FPGA AMD Versal, y lo que se
estableció en **simulación o en emulación compilada** del diseño real. Un número
de emulación nunca se presenta como un número de silicio.

### En silicio: el motor de corrección rehecho, de vuelta

El motor de corrección se reescribió durante el trabajo de arquitectura del
receptor que se describe más abajo. El enlace a escala con corrección se
reconstruyó con él y volvió a correr en la FPGA a 300 MHz. **Medido en silicio
el 1 de diciembre:**

| Resultado | Medido en silicio |
|---|---|
| Prueba de resistencia de una hora, corrección activa | **312.8 mil millones de tramas, 108 mil millones de palabras de código, cero errores** |
| Palabras de código dañadas | De 1 a 15 símbolos dañados: **todas reparadas**. 16: detectadas y marcadas |
| Protección al reiniciar | Tras cada pérdida y recuperación de los carriles, el receptor marca sus primeras palabras en lugar de fiarse de ellas: **visto en silicio en 4 de 4 reinicios forzados**, seguidos de 452 millones de tramas limpias |

Los conteos de tramas y de palabras de código coinciden con la corrida del
diseño anterior salvo por un error de redondeo, así que **la reescritura no costó
nada** en la configuración a escala. Esta versión en silicio es el enlace a escala
de un flujo, no el receptor completo de dos flujos.

### En silicio: la estructura completa de 16 carriles

Los primeros resultados de esta página venían de una configuración a escala de 8
carriles. La **estructura de transmisión de 16 carriles con alineación** corrió
después en la misma FPGA AMD Versal a 300 MHz:

| Resultado | Medido en silicio |
|---|---|
| Datos revisados en la estructura de 16 carriles | **326.4 Gb/s** |
| Prueba de resistencia | **1.08 billones de palabras comparadas, cero diferencias** |
| Manejo de carriles | Los 16 carriles enganchados, alineados y reordenados automáticamente |

### El receptor 1.6T completo, verificado de extremo a extremo

Es la estructura completa de recepción 1.6T: dos flujos de corrección de errores,
16 carriles, cuatro palabras de código a la vez, con corrección de errores.
**Todo esto es simulación o emulación, no silicio:**

| Resultado | Cómo se estableció |
|---|---|
| Cada ruta de corrección coincide con un decodificador de referencia independiente | 55,000 palabras de código aleatorias, con un decodificador escrito aparte del diseño; cada conteo idéntico |
| 30 configuraciones de estrés pasan | Errores aleatorios, ráfagas, palabras destruidas, cables desconectados y reenganche, tres anchos de ruta de datos, uno y dos flujos |
| **Más de 780 millones de palabras de código por el enlace completo** | Emulación compilada del diseño real, de transmisión a recepción |
| **Unos 62 mil millones de bloques de datos entregados; ninguno equivocado sin marca** | Cada bloque es el que se envió o está marcado como error. Cero excepciones |

La última fila es la propiedad que más importa en un enlace: **el receptor puede
rendirse con datos que no tienen arreglo, pero nunca entrega datos corruptos como
buenos.** Se cumplió en todas las corridas, incluidas las sobrecargadas a
propósito muy por encima del punto de diseño.

### Una nueva arquitectura de receptor, medida y no estimada

A 1.6T un receptor tiene que reparar un flujo continuo de palabras de código
dañadas. La respuesta convencional es añadir más decodificadores completos, lo
que cuesta área y energía. **Nuestro receptor toma otro camino (patente en
proceso), y medimos lo que aporta.**

La condición de prueba es **el peor caso para el que está diseñado el enlace**,
no uno cómodo: errores aleatorios en la línea con una tasa de error de bit de
2.4 × 10⁻⁴ antes de corregir, el nivel para el que se especifica esta clase de
FEC.

{{< fig "eth-rx.es.svg" "Palabras de código que el receptor no pudo atender a tiempo, con la tasa de error de peor caso para la que está diseñado el enlace. Emulación." >}}

| Medido por emulación | Palabras de código que el receptor no pudo atender a tiempo |
|---|---|
| Punto de partida, tres días antes | 1 de cada 4,800 |
| Tras el trabajo de arquitectura, **mismo número de decodificadores** | **1 de cada 8,000,000** |
| Configuración recomendada, en el punto de diseño | **Ninguna en 464 millones**, en cinco canales de error distintos |

- **Una mejora de 1,660 veces en tres días, sin añadir un solo decodificador.**
- **Nuestro propio modelo predijo la mejora antes de cada medición, y las
  mediciones cayeron sobre las predicciones, tres veces seguidas.** El diseño se
  guía por números, no por prueba y error.
- Con largas ráfagas de errores añadidas encima de la tasa de error de peor caso,
  la configuración recomendada siguió sin perder nada.
- **Nuevo el 1 de diciembre: probado con el modelo de ráfagas de la propia
  industria.** Además de nuestro perfil de estrés, ahora inyectamos el modelo de
  ráfagas de errores que usa el grupo de trabajo IEEE 802.3 para carriles de
  200 Gb/s (propagación de errores en el ecualizador del receptor, ajuste de peor
  caso), con las dos formas de compartir un carril físico y con precodificación.
  **La configuración recomendada no perdió nada en 96 millones de palabras de
  código.**
- **Nuevo el 2 de diciembre: más allá del punto de diseño, el margen está
  medido, no supuesto.** Subimos la tasa de errores de línea por encima de lo que
  admite la especificación de este FEC (emulación, 32 millones de palabras de
  código por fila):

  | Errores de línea | Configuración recomendada | Una configuración más pequeña, de menos área |
  |---|---|---|
  | Punto de diseño, aleatorios | Ninguna perdida | 1 en 8,000,000 |
  | 10 % por encima, aleatorios | **Ninguna perdida** | No probada |
  | 22 % por encima, aleatorios más ráfagas del IEEE | **Ninguna perdida** | 1 en 94,000 |
  | 22 % por encima, todo aleatorio | 1 en 2,300,000 | 1 en 2,000 |

  La configuración pequeña se desploma justo después del punto de diseño; la
  recomendada sigue funcionando, y cuando por fin empieza a rendirse, marca cada
  bloque afectado. **En ninguna fila se entregó nada equivocado.**
- Según nuestro propio análisis, un receptor convencional necesitaría varias
  veces más decodificadores completos para llegar al mismo resultado.

### Cumple su velocidad sobre FPGA real

El motor de corrección completo, en la configuración recomendada, se colocó y
enrutó por sí solo en la FPGA de evaluación: es una implementación real, no una
estimación. **Cumple 300 MHz.** Ocupa por sí solo unas tres cuartas partes de ese
dispositivo pequeño, y por eso el receptor completo necesita uno más grande (ver
"Lo que aún falta").

### Un método de verificación hecho para este problema

Los eventos raros no se pueden estudiar con simulación normal: a unos pocos
ciclos de enlace por segundo, un evento de uno en un millón tardaría meses en
verse una vez. Así que construimos una **emulación compilada del diseño real**, la
misma fuente que va al silicio, no un modelo de ella, que corre **unas 2,400 veces
más rápido** que la simulación: 8,400 ciclos de enlace por segundo por núcleo de
procesador. Muchos enlaces independientes corren en paralelo en una estación de
trabajo normal: **32 millones de palabras de código en alrededor de una hora.**
Eso es lo que convirtió "estimamos" en "medimos".

## Antes: el enlace a escala en silicio (26 de noviembre)

## Qué es

El núcleo Ethernet 1.6T de HERCOSS es nuestra propia implementación de la
velocidad Ethernet más rápida que se estandariza hoy: **1.6 terabits por
segundo**. Es una capa de enlace completa, diseñada en casa desde cero para el
chip [HERCOSS Exxo A1](/es/projects/hercoss-exxo-a1/).

{{< fig "eth-stack.svg" "Todo lo que hay entre la red interna del chip y los 16 carriles de línea es diseño propio de Hercoss." >}}

- **MAC:** generación y verificación de tramas.
- **PCS:** codificación de línea, aleatorización y distribución entre carriles.
- **FEC:** corrección de errores hacia adelante Reed-Solomon RS(544,514):
  codificador, detección de errores y corrección completa.
- **Alineación de carriles:** enganche, corrección de desfase y reordenamiento
  automáticos de los carriles.
- **Interfaz de software:** un banco de registros con contadores, eventos e
  interrupciones.

**No es un envoltorio de IP de terceros. Cada bloque es nuestro**, y la
arquitectura de su receptor de corrección de errores es nueva.

## Por qué importa

Los clústeres de IA y los centros de datos pasan de enlaces de 400G y 800G a
1.6T. A esa velocidad, la lógica que forma, protege y alinea los datos es uno de
los bloques digitales más difíciles de un chip, y hoy solo lo ofrecen unos pocos
proveedores. Un núcleo 1.6T europeo y desarrollado de forma independiente da al
HERCOSS Exxo A1 su propia red de alta velocidad, **sin depender de licencias**.

A 1.6 Tb/s un controlador ya no puede manejar una trama a la vez: cada ciclo de
reloj lleva 4,096 bits, suficiente para que varias tramas completas empiecen y
terminen dentro del mismo ciclo. El núcleo está hecho para eso desde el
principio, y su ancho coincide con ocho carriles de la red
[NOC_512](/es/projects/noc-512/), así que los datos pasan entre el puerto y el
resto del chip sin conversión.

{{< fig "eth-cycle.svg" "Un ciclo de reloj a 1.6 Tb/s: 4,096 bits, ocho carriles de red, varias tramas. Conceptual." >}}

## Medido, no prometido

El núcleo funciona hoy en silicio real, una FPGA AMD Versal, en una
configuración a escala que cabe en el dispositivo (un flujo FEC, 8 carriles), con
un reloj de sistema de 300 MHz y margen de timing medido. La cadena completa
funciona a la vez: MAC, PCS, FEC y alineación de carriles.

{{< fig "eth-hour.svg" "Una hora a plena carga en la placa FPGA, con contadores independientes en ambos extremos del enlace." >}}

| Resultado | Medido en silicio |
|---|---|
| Carga útil sostenida | **129 Gb/s** a través de MAC + PCS + FEC + alineación de carriles |
| Corrida de resistencia de una hora | **312 mil millones de tramas, cero errores** |
| Palabras de código revisadas en esa hora | **108 mil millones, cero malas** |
| Corrección de errores | **De 1 a 15 errores de símbolo por palabra de código: todos corregidos, ninguna trama perdida** |
| Más allá del límite del código | 16 errores de símbolo: detectados y señalados, nunca entregados como datos buenos |
| Varias palabras de código dañadas a la vez | **Reparadas juntas, a velocidad completa** |
| Manejo de carriles | Carriles mezclados, desplazados y desfasados a propósito: enganchados y reordenados automáticamente |
| Timing | Cierra a 300 MHz con margen medido |

### Corrige errores, en hardware, a toda velocidad

Inyectamos errores a propósito en el enlace en funcionamiento, desde software,
con control total sobre cuántos símbolos se dañan y dónde. Con la corrección
activa, los daños que destruirían tramas se reparan al vuelo: el receptor reporta
las palabras de código reparadas y la aplicación no pierde nada. El rendimiento
no cambia.

### Conoce su propio límite

{{< fig "eth-fec.svg" "Errores de símbolo inyectados por palabra de código en el enlace en funcionamiento. De 1 a 15: reparados. 16: declarada incorregible, nunca entregada." >}}

El código puede reparar hasta 15 errores de símbolo por palabra de código.
Probamos cada caso, 1, 2, 3 … 15: todos reparados. Con 16 el núcleo hace
exactamente lo que debe: declara la palabra de código incorregible y marca los
datos como inválidos. **En ninguna prueba se entregaron datos corruptos como
válidos.**

### Aguanta cuando los errores llegan en ráfagas

Los enlaces reales no fallan una palabra de código a la vez. En silicio dañamos
dos palabras de código en el mismo instante y lo repetimos diez veces seguidas:
**cada palabra de código se reparó, sin perder ninguna trama.** Un receptor
compacto que aguanta las ráfagas tolera muchos más errores de lo que su tamaño
sugiere.

{{< fig "eth-burst.svg" "Dos palabras de código dañadas en el mismo instante, diez rondas seguidas, en el enlace en funcionamiento en silicio." >}}

### Sigue el estándar bit a bit

{{< fig "eth-vectors.svg" "La ruta de transmisión reproduce exactamente los vectores de prueba de referencia oficiales." >}}

La ruta de transmisión reproduce exactamente los vectores de prueba de
referencia oficiales del IEEE 802.3 para 200G, 400G y 800G, y los vectores de
ejemplo publicados del borrador del estándar 1.6T (P802.3dj).

## Cómo llegamos aquí

| Paso | Hito |
|---|---|
| MAC | Controlador de tramas completo y verificado en simulación con cuatro anchos de ruta de datos, incluido el ancho completo de 1.6 Tb/s; de la primera línea a un diseño limpio en timing en una sola sesión de trabajo |
| MAC + PCS en silicio | A un cuarto del ancho final: 258.3 Gb/s de carga útil, exactamente la cifra teórica; 625 mil millones de tramas en una hora, cero errores |
| Capa de enlace completa en silicio | Corrección de errores y alineación de carriles añadidas: 129 Gb/s a través de la cadena completa, 312 mil millones de tramas en una hora, cero errores |
| Ráfagas de errores en silicio | Dos palabras de código dañadas a la vez, diez veces seguidas: todas reparadas a velocidad completa, ninguna trama perdida |
| Estructura de 16 carriles en silicio | 326.4 Gb/s por la estructura de transmisión completa de 16 carriles con alineación; 1.08 billones de palabras comparadas, cero diferencias |
| Receptor 1.6T completo (emulación) | Más de 780 millones de palabras de código, unos 62 mil millones de bloques de datos, ninguno equivocado sin marca |
| Nueva arquitectura de receptor (emulación) | Palabras sin atender a tiempo: de 1 en 4,800 a 1 en 8,000,000 con los mismos decodificadores; ninguna en 464 millones en la configuración recomendada en el punto de diseño, incluido el modelo de ráfagas del IEEE, y ninguna con un 10 % más de errores de línea |
| Motor de corrección rehecho en silicio | Enlace a escala reconstruido, a 300 MHz: 312.8 mil millones de tramas y 108 mil millones de palabras de código en una hora, cero errores; protección al reiniciar vista en 4 de 4 reinicios forzados |

{{< detalle "¿Por qué el rendimiento más reciente es menor que el anterior?" >}}
La corrida anterior de 258.3 Gb/s llevaba el controlador de tramas y las
primeras etapas del PCS. La corrida más reciente lleva la capa de enlace
completa, incluidos el decodificador Reed-Solomon y la alineación de carriles, en
una configuración a escala para caber en la misma FPGA. Ambas se miden a 300 MHz
en la misma placa. La tasa de la ruta de datos completa de 1.6 Tb/s se
establecerá en el propio chip A1.
{{< /detalle >}}

## Lo que aún falta

Creemos en decir lo que todavía no está hecho.

- **Los resultados del nuevo receptor son emulación y simulación, no silicio.**
  El receptor 1.6T completo con corrección es más grande que nuestra FPGA de
  evaluación. Se demostrará en silicio en un dispositivo más grande o en el
  chip A1, que es también donde se establecerá su velocidad completa.
- **En silicio hoy:** el enlace a escala con corrección, con el motor de
  corrección rehecho (corrida repetida el 1 de diciembre), y la estructura
  completa de 16 carriles.
- **"Ninguna en 464 millones" es una cota, no cero:** muestra que la pérdida en
  el punto de diseño está por debajo de aproximadamente 1 en 150 millones (95 % de
  confianza), sumando cinco canales de error: errores aleatorios (32 millones),
  nuestras propias ráfagas largas (336 millones) y tres variantes del modelo de
  ráfagas del IEEE (96 millones). Por canal la cota es más débil; solo para
  errores aleatorios, 1 en 10 millones.
- **Más allá del punto de diseño, la configuración recomendada sí acaba perdiendo
  palabras de código:** 14 de 32 millones con un 22 % más de errores aleatorios.
  Todas quedaron marcadas.
- **Los canales de ráfagas son nuestro propio perfil de estrés y un modelo
  publicado.** Ninguno de los dos es una medición de un transceptor real. La
  emulación está lista para reproducir un perfil de errores medido en cuanto haya
  uno disponible.
- **Los casos más allá del punto de diseño son pruebas de estrés que elegimos
  nosotros**, no condiciones de prueba normativas.
- **El canal de prueba es interno** al dispositivo o a la emulación. La conexión
  a transceptores ópticos o eléctricos es el siguiente paso de integración.

## El método

Cada resultado de esta página sigue la misma regla: **simularlo, sintetizarlo y
luego probarlo en la placa.** Nada se reporta como funcionando hasta que haya
corrido en silicio con contadores independientes en ambos extremos del enlace, y
cada cambio corre al menos una hora de tráfico continuo antes de contar. Donde el silicio no puede mostrar un evento raro, lo muestra la emulación compilada del mismo código, y la página dice cuál es cuál.

## Construido sobre Ethernet probado

El núcleo 1.6T se basa en la familia Ethernet de Hercoss que ya funciona en
silicio FPGA: un MAC y PCS de 40G que interoperan con una tarjeta de red
comercial en una prueba de una hora con cero errores, Ethernet de 25G y un enlace
SerDes de 103 Gb/s. Vea [Enlaces de alta velocidad](/es/projects/high-speed-links/).

## En el Exxo A1

En el [HERCOSS Exxo A1](/es/projects/hercoss-exxo-a1/), este núcleo maneja el
puerto 1.6TbE en ocho carriles PAM4 de 224 Gb/s, parte de los hasta ~2 Tbps de
Ethernet que el chip puede llevar a la vez.

*Los detalles de la tecnología se reservan mientras la patente está en proceso.*
Para consultas técnicas o de inversión:
[adrian@hercoss.com](mailto:adrian@hercoss.com) ·
[Invertir en Hercoss →](/es/invest/)
