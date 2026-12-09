---
build:
  publishResources: false
title: "ETH_1T6 — Ethernet a 1.6 Tb/s, con un tiempo que se puede demostrar"
layout: article
weight: 6
estado: "Tiempo de precisión IEEE 1588 en silicio (9 dic): marcas de tiempo exactas con FEC, el tiempo de cada trama autoverificado, 312,800 millones de tramas por hora con cero errores · reloj transparente de un paso en verificación"
hidecover: true
seotitle: "ETH_1T6: núcleo IP Ethernet 1.6 Tb/s con MAC, PCS, RS-FEC y tiempo de precisión IEEE 1588 — Hercoss"
summary: "La interfaz Ethernet del HERCOSS Exxo A1: un núcleo de la trama al carril, con MAC, PCS, RS-FEC, control de flujo y tiempo de precisión IEEE 1588. Diseñado desde una hoja en blanco y propiedad de Hercoss. En silicio sus marcas de tiempo se mantienen exactas con FEC activo, 120.000 ns para cada trama, y el núcleo comprueba en hardware el tiempo de cada trama: 312,800 millones de tramas en una hora, ninguna con tiempo erróneo, cero errores."
datos:
  - "Tiempo de precisión IEEE 1588 en silicio"
  - "Marcas exactas con FEC: 120.000 ns, mín = máx"
  - "312,800 M tramas por hora, 0 errores, 0 a destiempo"
  - "65 M marcas contrastadas, todas iguales"
  - "129.2 Gb/s de carga útil en el prototipo"
  - "Reloj transparente de un paso en verificación"
---

{{< stats >}}
{{< stat "0" "tramas con tiempo erróneo: el núcleo comprobó en hardware el tiempo de las 312,800 millones de tramas de una corrida de una hora" >}}
{{< stat "120.000 ns" "de retardo de lazo para cada trama PTP con FEC activo, mínimo igual a máximo (6.667 ns de dispersión sin la compensación)" >}}
{{< stat "312,800 M" "tramas por corrida de una hora en silicio, cero errores, cuatro versiones seguidas" >}}
{{< stat "65 M" "marcas de tiempo contrastadas con una ruta independiente del núcleo, todas iguales hasta el último bit" >}}
{{< /stats >}}

{{< aviso "Patente en proceso" >}}
La arquitectura del receptor con corrección de errores es nueva y su proceso de
patente está en curso. Esta página muestra lo que logra el núcleo; los detalles
de la tecnología se reservan hasta que ese proceso lo permita. Los resultados del tiempo de precisión se publican; los métodos detrás de ellos no.
{{< /aviso >}}

**La interfaz Ethernet del HERCOSS Exxo A1. Un núcleo de la trama al carril:
MAC, PCS, RS-FEC, control de flujo y tiempo de precisión IEEE 1588.** Diseñado
desde una hoja en blanco, propiedad de Hercoss, hecho para fabricarse.

{{< fig "eth-blocks.es.svg" "Diagrama de bloques del núcleo ETH_1T6: cliente, MAC, control de flujo, PCS, RS-FEC, carriles, unidad de tiempo de precisión, banco de registros, desactivación por actividad." >}}

## Por qué importa el tiempo preciso

La Ethernet rápida ya no es solo velocidad. **La radio 5G y 6G, las redes de
centros de datos, el control industrial y los satélites necesitan que cada nodo
coincida en la hora, al nanosegundo,** por los mismos enlaces que llevan los
datos. Eso es difícil justo donde los enlaces son más rápidos: la corrección de
errores (FEC), que todo enlace de alta velocidad necesita, perturba el tiempo de
las tramas que protege.

**ETH_1T6 está construido alrededor de ese problema.** Sus marcas de tiempo no
se mueven cuando el FEC está activo. Y no pide que se crea esa afirmación:
**el núcleo comprueba su propio tiempo en cada trama, en hardware, mientras
corre.**

## Nuevo, 9 de diciembre: medido en silicio

{{< fig "eth-sil9.es.svg" "Seis cifras medidas en silicio en nuestro laboratorio, diciembre de 2026." >}}

- **312,800 millones de tramas en una hora, cero errores.** Repetido en cuatro
  versiones seguidas, con y sin FEC. Ni una trama mala, ni una palabra de código
  mala, la alineación nunca se perdió.
- **129.2 Gb/s de carga útil** en el prototipo FPGA con un reloj de núcleo de
  300 MHz.
- **Cada función ejercitada en el cable:** inyección de errores y recuperación,
  reinicios del enlace, PAUSE y control de flujo por prioridad, filtrado de
  direcciones, longitud máxima, señalización de fallos del enlace.
- **Bajo consumo por diseño:** las etapas sin trabajo dejan de conmutar. **En
  sesenta millones de ciclos ociosos las etapas desactivadas cargaron cero
  veces.**

## Tiempo de precisión

{{< fig "eth-ts.es.svg" "Retardo de lazo de tramas PTP con RS-FEC activo: de 120.000 a 126.667 ns sin compensación, 120.000 ns para cada trama con ella. Medido en silicio." >}}

- **Un reloj de hardware** con resolución por debajo del nanosegundo y control
  fino de frecuencia, marcas de tiempo en ambas direcciones, salida y entrada de
  pulso por segundo.
- **Exacto con FEC.** Con FEC activo y la compensación apagada, el retardo de
  lazo medido de las tramas PTP se dispersa en 6.667 ns. **Con la compensación
  de ETH_1T6 es de 120.000 ns para cada trama: mínimo y máximo iguales.**
- **Autoverificado.** El núcleo verifica en hardware el tiempo de transmisión de
  cada trama. **En una corrida de una hora comprobó las 312,800 millones de
  tramas y no discrepó con ninguna.** Sesenta y cinco millones de marcas de
  tiempo se contrastaron con una ruta independiente del mismo núcleo: todas
  iguales, hasta el último bit.
- **Reloj transparente de un paso (en verificación).** El núcleo escribe el
  tiempo en las tramas PTP mientras pasan, así una red de estos puertos
  distribuye la hora sin software en el camino.

## Hecho para producción

- **Un núcleo, un dueño:** sin bloques licenciados dentro.
- Un banco de registros con estado, contadores e interrupción para cada función.
- RTL portable: el mismo diseño en FPGA hoy y en el silicio del A1.
- Una suite de regresión y una autoprueba de hardware que corre en el
  dispositivo real.
- **Cada versión se cierra en silicio antes de empezar la siguiente.**

## Hoja de ruta

{{< fig "eth-road9.es.svg" "Siete pasos: cinco probados en silicio, el reloj transparente de un paso en verificación, 1.6 Tb/s en silicio después." >}}

| Paso | Estado |
|---|---|
| MAC, PCS, RS-FEC, alineación de carriles | **Probado en silicio** |
| Control de flujo, estadísticas, filtros | **Probado en silicio** |
| Reloj y marcas de tiempo IEEE 1588 | **Probado en silicio** |
| Marcas de tiempo exactas con FEC | **Probado en silicio** |
| Tiempo de cada trama autoverificado | **Probado en silicio** |
| Reloj transparente de un paso | En verificación |
| Modo 1.6 Tb/s en silicio | Siguiente: necesita una plataforma de tasa completa |

## Dónde somos honestos

Las cifras de arriba vienen de un prototipo FPGA en una configuración de
129 Gb/s. **El modo de 1.6 Tb/s es el mismo diseño en su configuración más
ancha; corre en simulación e irá al silicio en una plataforma que pueda
llevarlo.** En el prototipo el FEC funciona como detección de errores; el
corrector está verificado en simulación. Publicamos lo que hemos medido, y
decimos lo que no.

## 6 de diciembre: todo lo que un chip de producción necesita de un MAC Ethernet

Un MAC que solo mueve tramas es una demostración. Un MAC que va dentro de un
chip también tiene que contar, filtrar, vigilar, pausar y reportar. **El 6 de
diciembre el núcleo ganó ese conjunto completo de funciones, y todo se probó en
silicio en una sola sesión.**

{{< fig "eth-mac.es.svg" "Las funciones MAC de producción en el enlace en funcionamiento en silicio, seguidas de una hora por un cable externo. Placa propia, 300 MHz." >}}

- **Estadísticas de tráfico completas:** conteo de tramas, tamaños y clases de
  error, los números en los que confían el software de red y los operadores.
- **Filtrado de direcciones:** unicast, multicast y broadcast.
- **Aplicación de la longitud máxima de trama.**
- **Control de flujo, PAUSE clásico y PFC por prioridad:** el enlace se pausó y
  se reanudó **sin perder ni dañar una sola trama.** El control de flujo por
  prioridad es la base de las redes sin pérdidas de los centros de datos y de
  los clústeres de IA.
- **Señalización de fallas del enlace:** las fallas locales y remotas se
  detectan y se reportan.

| Resultado | Medido en silicio, placa propia, 300 MHz |
|---|---|
| Pruebas de funciones | **Todas pasaron** |
| Una hora por un cable externo | **312.8 mil millones de tramas, cero errores** |
| Carga útil durante esa hora | **129 Gb/s** |

Las corridas en silicio verifican la contabilidad exacta trama por trama: un
resultado solo cuenta cuando los números de ambos extremos cuadran.

## De los datos que entran a los carriles 1.6T que salen

{{< fig "eth-path.es.svg" "Todo lo que hay entre los datos del chip y los 16 carriles de línea es diseño propio de Hercoss. Verde: probado en silicio en la configuración a escala. Azul: emulación." >}}

El núcleo Ethernet 1.6T de HERCOSS es un **núcleo IP completo de capa de enlace
Ethernet para 1.6 terabits por segundo**, la generación más nueva de Ethernet,
escrito desde cero por Hercoss para el chip
[HERCOSS Exxo A1](/es/projects/hercoss-exxo-a1/). Cubre todo lo que hay entre
los datos del chip y los carriles ópticos o eléctricos:

- **MAC:** manejo de tramas, con las funciones de producción de arriba.
- **PCS:** codificación de línea y reparto en los carriles, con enganche,
  corrección de desfase y reordenamiento automáticos.
- **RS-FEC:** corrección de errores Reed-Solomon. Repara palabras de código
  dañadas hasta el límite del código estándar y marca con fiabilidad todo lo
  que lo exceda. Sus motores tienen control de ahorro de energía.
- **Interfaz de registros para software:** contadores, eventos y control
  completo desde software.

**Es escalable por diseño:** el mismo código corre desde una configuración de
prueba angosta hasta el ancho 1.6T completo. **No es un envoltorio de IP de
terceros. Cada bloque es nuestro.**

## Por qué importa

Ethernet 1.6T es el enlace al que **se están moviendo ahora los clústeres de IA y
los centros de datos.** A esa velocidad, la lógica que forma, protege y alinea
los datos es uno de los bloques digitales más difíciles de un chip, y **muy
pocas empresas tienen su propia implementación.** Tener el núcleo propio
significa que el A1 **no depende de licencias de terceros para su interfaz más
rápida.**

A 1.6 Tb/s un controlador ya no puede manejar una trama a la vez: cada ciclo de
reloj lleva 4,096 bits, suficiente para que varias tramas completas empiecen y
terminen dentro del mismo ciclo. El núcleo está hecho para eso desde el
principio, y su ancho coincide con ocho carriles de la red
[NOC_512](/es/projects/noc-512/), así que los datos pasan entre el puerto y el
resto del chip sin conversión.

{{< fig "eth-cycle.svg" "Un ciclo de reloj a 1.6 Tb/s: 4,096 bits, ocho carriles de red, varias tramas. Conceptual." >}}

## Cómo se valida

- **La placa de desarrollo no puede correr a la tasa de línea de 1.6T.** Su FPGA es mucho más pequeña que el A1. Por eso **cada función se
  prueba en silicio real en una configuración a escala, con el mismo reloj de
  300 MHz.**
- **El ancho 1.6T completo y la estructura de carriles se prueban en simulación
  y emulación**, con el mismo código que va a silicio.
- **Cada versión pasa largas campañas de pruebas automatizadas** antes de llegar
  a la placa.

Mantenemos los dos tipos de evidencia claramente separados: un número de
emulación nunca se presenta como un número de silicio.

## Seis hitos, de noviembre al 6 de diciembre

{{< fig "eth-milestones.es.svg" "Del primer silicio a un MAC de producción. Cada corrida de una hora: cero errores." >}}

| Cuándo | Hito | Resultado |
|---|---|---|
| Nov 2026 | **Primer silicio** | 236.8 Gb/s en la primera pasada, luego 258.3 Gb/s de carga útil verificada a 300 MHz; una hora: unos 626 mil millones de tramas, cero errores |
| Nov 2026 | **Interfaz completa de registros para software en silicio** | Incluido un lazo por cable externo, errores de línea inducidos y recuperación; una hora: 626 mil millones de tramas, cero errores |
| Nov 2026 | **Estructura de carriles 1.6T en silicio** | Dos flujos, 16 carriles: 326.4 Gb/s de línea verificados bit a bit; una hora: más de 1 billón de palabras de carril, ninguna equivocada |
| Dic 2026 | **Corrección de errores en silicio** | Errores corregidos hasta el límite del estándar, lo que lo excede se marca con fiabilidad; una hora: 313 mil millones de tramas y 108 mil millones de palabras de código, cero errores |
| Dic 2026 | **Control de ahorro de energía** de los motores de corrección | Verificado en emulación |
| 6 dic 2026 | **Funciones MAC de producción en silicio** | Estadísticas, filtrado, longitud de trama, PAUSE y PFC, señalización de fallas: todas las pruebas pasaron; una hora por cable externo: 312.8 mil millones de tramas, cero errores, 129 Gb/s de carga útil |

## Calidad de ingeniería

- **El timing cierra a 300 MHz en la placa con cero rutas fallidas**, tras una
  ronda de limpieza dedicada. Los problemas se encontraron con las herramientas
  de análisis propias de Hercoss y **se corrigieron en el diseño, no se
  escondieron bajando el reloj.**
- **Cada función tiene su propio banco de pruebas automatizado en todos los
  anchos soportados**, y las corridas en silicio verifican la contabilidad exacta
  trama por trama.

## A fondo: el receptor con corrección de errores (2 de diciembre)

{{< fig "eth-evidence.es.svg" "Dos tipos de evidencia, por separado: lo que corrió en silicio y lo que se estableció en simulación y en emulación compilada del diseño real." >}}

Todo lo que sigue está medido. Mantenemos visiblemente separados dos tipos de
evidencia: lo que corrió **en silicio**, en una FPGA en nuestro laboratorio, y lo que se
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
después en la misma FPGA de laboratorio propio a 300 MHz:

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
- **Nuestro propio modelo dio la mejora antes de cada medición, y las mediciones
coincidieron con él, tres veces seguidas.** El diseño se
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

## Antes en silicio: el enlace a escala (26 de noviembre)

El núcleo funciona hoy en silicio real, una FPGA en nuestro laboratorio, en una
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
| MAC + PCS en silicio | 236.8 Gb/s en la primera pasada; luego, a un cuarto del ancho final, 258.3 Gb/s de carga útil, exactamente la cifra teórica; unos 626 mil millones de tramas en una hora, cero errores |
| Interfaz de registros en silicio | Interfaz completa de registros, lazo por cable externo, errores de línea inducidos y recuperación; 626 mil millones de tramas en una hora, cero errores |
| Capa de enlace completa en silicio | Corrección de errores y alineación de carriles añadidas: 129 Gb/s a través de la cadena completa, 312 mil millones de tramas en una hora, cero errores |
| Ráfagas de errores en silicio | Dos palabras de código dañadas a la vez, diez veces seguidas: todas reparadas a velocidad completa, ninguna trama perdida |
| Estructura de 16 carriles en silicio | 326.4 Gb/s por la estructura de transmisión completa de 16 carriles con alineación; 1.08 billones de palabras comparadas, cero diferencias |
| Receptor 1.6T completo (emulación) | Más de 780 millones de palabras de código, unos 62 mil millones de bloques de datos, ninguno equivocado sin marca |
| Nueva arquitectura de receptor (emulación) | Palabras sin atender a tiempo: de 1 en 4,800 a 1 en 8,000,000 con los mismos decodificadores; ninguna en 464 millones en la configuración recomendada en el punto de diseño, incluido el modelo de ráfagas del IEEE, y ninguna con un 10 % más de errores de línea |
| Motor de corrección rehecho en silicio | Enlace a escala reconstruido, a 300 MHz: 312.8 mil millones de tramas y 108 mil millones de palabras de código en una hora, cero errores; protección al reiniciar vista en 4 de 4 reinicios forzados |
| Ahorro de energía (emulación) | Control de ahorro de energía de los motores de corrección, verificado en emulación |
| Funciones MAC de producción en silicio (6 dic) | Estadísticas, filtrado de direcciones, longitud de trama, PAUSE y PFC, señalización de fallas: todas las pruebas pasaron; una hora por cable externo: 312.8 mil millones de tramas, cero errores, 129 Gb/s de carga útil |
| Limpieza de timing | 300 MHz en la placa con cero rutas fallidas, corregido en el diseño, sin bajar el reloj |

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

- **Siguiente: los puntos de conformidad que faltan en el lado de recepción, y
  más reducción de área para el chip.**
- **El silicio a tasa completa de 1.6T requiere un dispositivo más grande o el
  propio A1.** El diseño está listo para ello en simulación y emulación.
- **Los resultados del nuevo receptor son emulación y simulación, no silicio.**
  El receptor 1.6T completo con corrección es más grande que nuestra FPGA de
  evaluación. Se demostrará en silicio en un dispositivo más grande o en el
  chip A1, que es también donde se establecerá su velocidad completa.
- **En silicio hoy:** las funciones MAC de producción, la interfaz de registros
  para software, el enlace a escala con corrección y el motor de corrección
  rehecho, y la estructura completa de 16 carriles, todo en configuraciones a
  escala a 300 MHz.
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
- **El canal de prueba es interno** al dispositivo, un cable externo corto en la
  placa, o la emulación. La conexión a transceptores ópticos o eléctricos es el
  siguiente paso de integración.

## El método

Cada resultado de esta página sigue la misma regla: **simularlo, sintetizarlo y
luego probarlo en la placa.** Nada se reporta como funcionando hasta que haya
corrido en silicio con contadores independientes en ambos extremos del enlace, y
cada cambio corre al menos una hora de tráfico continuo antes de contar. Donde el silicio no puede mostrar un evento raro, lo muestra la emulación compilada del mismo código, y la página dice cuál es cuál.

## Construido sobre Ethernet probado

El núcleo 1.6T se basa en la familia Ethernet de Hercoss que ya funciona en
silicio FPGA: un MAC y PCS de 40G que interoperan con una tarjeta de red
comercial en una prueba de una hora con cero errores, Ethernet de 25G, un enlace
SerDes de 103 Gb/s y un núcleo de tiempo de precisión (PTP). Vea [Enlaces de alta velocidad](/es/projects/high-speed-links/).

## En el Exxo A1

En el [HERCOSS Exxo A1](/es/projects/hercoss-exxo-a1/), este núcleo maneja el
puerto 1.6TbE en ocho carriles PAM4 de 224 Gb/s, parte de los hasta ~2 Tbps de
Ethernet que el chip puede llevar a la vez.

*Los detalles de la tecnología se reservan mientras la patente está en proceso.*
Para consultas técnicas o de inversión:
[adrian@hercoss.com](mailto:adrian@hercoss.com) ·
[Invertir en Hercoss →](/es/invest/)
