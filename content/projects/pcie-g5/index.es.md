---
title: "PCIE_G5: PCIe Gen5 para el espacio, un enlace que se repara solo"
layout: article
weight: 8
estado: "En desarrollo · capa física completa · 4 × 16 Gb/s en silicio, una hora sin errores, repetido con el código actual · 16 carriles cierran timing a 250 MHz · negociación de Gen1 a Gen5 en simulación (30 nov 2026)"
hidecover: true
seotitle: "PCIE_G5: IP de controlador PCI Express Gen1–Gen5 europeo para el espacio — Hercoss"
summary: "El controlador PCI Express propio de Hercoss para el HERCOSS Exxo A1, escrito desde cero en VHDL-2008. Un solo núcleo cubre las cinco velocidades, de 2.5 GT/s a 32 GT/s, de 1 a 16 carriles, en una versión comercial y otra endurecida contra radiación a partir del mismo código. Dos días desde la primera línea de código hasta un enlace que se entrena solo y funciona sin errores en transceptores reales, con autorreparación ante radiación medida en microsegundos."
datos:
  - "Gen1 a Gen5 · 2.5 a 32 GT/s"
  - "De 1 a 16 carriles"
  - "Silicio: 4 × 16 Gb/s, 1 hora, 0 errores"
  - "Autorreparación en µs, en silicio"
  - "82 / 82 corridas de simulación pasan"
  - "16 carriles: timing cerrado a 250 MHz"
---

{{< stats >}}
{{< stat "2 días" "desde la primera línea de código hasta un enlace que se entrena solo y funciona sin errores en transceptores reales" >}}
{{< stat "0" "errores en dos corridas de una hora en silicio, con tres días de diferencia: unos 390 mil millones de palabras cada una a 4 × 16.0 Gb/s" >}}
{{< stat "~4 µs" "para reparar una perturbación en un receptor en silicio, sin salir del modo de datos; un reentrenamiento estándar toma milisegundos" >}}
{{< stat "250 MHz" "la capa física completa con 16 carriles cierra timing en FPGA, cero rutas fallidas; Gen5 necesita unos 246" >}}
{{< /stats >}}

{{< aviso "Análisis de patente en curso" >}}
Las funciones nuevas de PCIE_G5 que se listan abajo están en análisis de
patente. Esta página dice qué hacen y qué se midió, nunca cómo funcionan.
{{< /aviso >}}

## Nuevo, 30 de noviembre: se sostiene, y escala a 16 carriles

**El cuarto día de PCIE_G5 trajo dos resultados que valen más que una función
nueva: las cifras en silicio se sostienen con el código de hoy, y la capa
física completa cierra timing en FPGA con el ancho completo de 16 carriles.**

### Misma placa, mismas pruebas, tres días después: otra vez cero errores

Las pruebas en silicio del primer día se repitieron el 30 de noviembre con el
código tal como está tras tres días, incluidos dos bloques de la ruta de
recepción rehechos para 16 carriles. **Todo esto es en silicio:**

{{< fig "pcie-repeat.es.svg" "Las pruebas en silicio del primer día, repetidas con el código actual en la misma placa. En silicio, 4 × 16.0 Gb/s." >}}

- **Segunda corrida de una hora: 389,812,477,510 palabras de prueba enviadas y
  el mismo número recibidas correctas. Cero errores de cualquier tipo, cero
  recuperaciones del enlace.** Otra vez una tasa de error de bit menor a
  1.3 × 10⁻¹⁴ (95 % de confianza).
- **Los dos casos de autorreparación pasaron de nuevo sin recuperar el
  enlace** (374 y 516 palabras afectadas esta vez; la cifra depende de dónde
  cae la perturbación).
- **Carril muerto:** de vuelta en dos carriles a los 25 ms con una
  recuperación, y cuatro carriles otra vez tras reiniciar.

Así, cada cifra en silicio de esta página vale para el código actual, no solo
para la versión del primer día.

### 16 carriles: de 13,456 rutas fallidas a cero

{{< fig "pcie-t16.es.svg" "La capa física completa con entrenamiento y ecualización a 16 carriles en la AMD Versal xcve2302-1LP, fuera de contexto." >}}

La capa física completa, con entrenamiento del enlace y ecualización, ahora
**cierra timing en FPGA con 16 carriles a 250 MHz sin ninguna ruta fallida**,
con unos 100,000 LUT, dos tercios de esta FPGA. En esta arquitectura Gen5
necesita unos 246 MHz. La primera corrida de 16 carriles llegó a 181 MHz con
13,456 rutas fallidas; **tres rondas de trabajo el 29 y 30 de noviembre la
llevaron a cero.**

## Qué es

**PCIE_G5 es el núcleo controlador PCI Express propio de Hercoss** para el FPGA
SoC [HERCOSS Exxo A1](/es/projects/hercoss-exxo-a1/), escrito desde cero en
VHDL-2008. Un solo núcleo cubre **las cinco velocidades, de 2.5 GT/s (Gen1) a
32 GT/s (Gen5), de 1 a 16 carriles**, y se construye en dos versiones a partir
del mismo código: una comercial (COTS) y otra endurecida contra radiación para
el espacio. El plan del Exxo A1 tiene **tres puertos PCIe Gen5 x16.**

El desarrollo empezó el 27 de noviembre de 2026. **El primer día la capa física
corrió en transceptores reales:** cuatro carriles a 16 Gb/s cada uno en una
placa AMD Versal, con el enlace entrenado por el propio núcleo, una hora con
cero errores. **A los dos días ya existe la capa física completa:** el enlace
arranca a 2.5 GT/s, negocia ancho y velocidad, se ecualiza y sube a la velocidad
más alta que soportan ambos lados, hasta 32 GT/s. Esa subida está demostrada en
simulación.

{{< fig "pcie-a1.es.svg" "Dónde va PCIE_G5 en el HERCOSS Exxo A1: tres puertos Gen5 x16 entre la red de 512 bits del chip y el mundo exterior. Plan." >}}

## Por qué construimos el nuestro

**PCIe es la forma en que un chip habla con el resto de la computadora:**
almacenamiento, aceleradores, tarjetas de red y otros procesadores. Un puerto
Gen5 x16 lleva unos **504 Gb/s de carga útil en cada sentido.**

- **Sin licencia por chip.** Cada Exxo A1 lleva tres de estos puertos sin
  volver a pagarlos.
- **Control total de la versión endurecida contra radiación.** Un controlador
  comprado es una caja negra; el nuestro se puede endurecer donde el espacio lo
  pide.
- **Una fuente europea** para un bloque que normalmente se compra a un puñado
  de proveedores de IP.
- **Hecho para el espacio.** Una partícula puede sacar de paso a un enlace de
  alta velocidad. Un enlace estándar entonces se detiene y se reentrena, lo que
  toma milisegundos. PCIE_G5 está diseñado para que las perturbaciones más
  comunes se **reparen en el lugar en microsegundos**, mientras los datos
  siguen fluyendo por los demás carriles.

## Qué es nuevo en este núcleo

1. **Un carril que se repara solo.** Dos tipos de perturbación del receptor que
   normalmente obligan a reentrenar todo el enlace los repara el propio
   carril. *En silicio:* unos 4 y unos 7 µs de interrupción, solo en el carril
   afectado; el enlace nunca salió del modo de datos. Repetido en el enlace
   autoentrenado: cero recuperaciones del enlace.
2. **Un enlace que sobrevive a un carril muerto.** Con uno de cuatro carriles
   apagado con tráfico, el enlace volvió en dos carriles a los 25 ms sin
   empezar el entrenamiento desde el principio. *En silicio.*
3. **Carriles que se realinean solos.** En las velocidades bajas, cuando un
   carril pierde una marca, el receptor realinea todos los carriles dentro del
   flujo de datos en marcha. *En simulación, de 1 a 16 carriles.*
4. **Un solo reloj de 2.5 a 32 GT/s.** Ambas codificaciones de línea corren con
   el mismo reloj del núcleo, así que un cambio de velocidad no cambia relojes
   dentro del núcleo. *En simulación; timing cerrado en la FPGA.*
5. **Una ecualización que sirve para cualquier transceptor.** El núcleo lleva
   toda la negociación y solo le pide al receptor un número: qué tan buena está
   la señal ahora. Así el mismo núcleo puede ir sobre un transceptor de FPGA o
   sobre el front-end analógico propio de Hercoss en el chip. *En simulación.*
6. **COTS y endurecido contra radiación del mismo código.** Las funciones de
   endurecimiento son interruptores del mismo código, no un segundo diseño.

*Planeado, aún sin escribir:* retirar un carril dañado sin ninguna
interrupción, monitoreo de salud por carril y un búfer de reenvío tolerante a
la radiación en la capa de enlace de datos.

{{< fig "pcie-upset.es.svg" "La intención, lado a lado. Izquierda: un enlace estándar se detiene en todos los carriles. Derecha: PCIE_G5 repara en el lugar el carril afectado mientras los demás siguen, como se midió en silicio. Concepto, no a escala." >}}

## Primer silicio: una hora, cero errores

El 27 de noviembre de 2026, el mismo día en que empezó el desarrollo, PCIE_G5
corrió en una placa Trenz TE0950 con un dispositivo AMD Versal: **cuatro
carriles a 16.0000 Gb/s cada uno (medido)**, con los transceptores en lazo
interno. Todas las cifras de esta sección son **en silicio.**

{{< fig "pcie-hour.es.svg" "La corrida de una hora de la ruta de datos: 389,812,475,855 palabras de prueba enviadas y el mismo número recibidas correctas, en los cuatro carriles." >}}

- **Corrida de una hora en el enlace que el núcleo entrenó solo:**
  389,812,506,472 palabras de prueba enviadas y el mismo número recibidas
  correctas. **Cero errores de ningún tipo en ningún carril, cero
  recuperaciones del enlace.** 2.3 × 10¹⁴ bits en la línea: una **tasa de error
  de bit menor a 1.3 × 10⁻¹⁴** (95 % de confianza). Carga útil revisada a
  55.4 Gb/s.
- Una corrida anterior de una hora de la ruta de datos el mismo día:
  389,812,475,855 palabras, el mismo resultado.
- La compilación en FPGA de la prueba en placa cumplió timing con 1.4 ns de
  margen a 125 MHz.
- **Repetido el 30 de noviembre con el código actual:** una segunda corrida de
  una hora, 389,812,477,510 palabras, cero errores, cero recuperaciones.

### Después lo golpeamos a propósito

{{< fig "pcie-inject.es.svg" "Fallos inyectados en silicio mientras el enlace llevaba datos. En cada inyección solo el carril afectado reportó algo; los otros tres se quedaron en cero." >}}

| Fallo inyectado en silicio | Resultado |
|---|---|
| Un bit invertido | Detectado, atribuido al carril correcto, el enlace sigue arriba |
| Perturbación en el estado del desaleatorizador de un receptor | **Reparada por el propio receptor**; 438 palabras afectadas (unos 4 µs); el enlace nunca salió del modo de datos |
| Deslizamiento de bit en la recuperación de reloj de un carril | **Reparado por el propio receptor**; 724 palabras perdidas (unos 7 µs); el enlace nunca salió del modo de datos |
| Reentrenamiento con tráfico | 54 millones de palabras, ninguna mala ni perdida |

{{< fig "pcie-train.es.svg" "Un carril apagado con el enlace en marcha: el enlace vuelve en dos carriles a los 25 ms con una recuperación, y regresa a cuatro carriles cuando el carril se vuelve a encender. Qué carril aparece apagado es ilustrativo." >}}

- **Un carril apagado con el enlace en marcha:** de vuelta en dos carriles a
  los 25 ms, una recuperación, sin reiniciar el entrenamiento. Tráfico en dos
  carriles: cero errores a 27.7 Gb/s.
- **Carril encendido de nuevo** y enlace reiniciado: cuatro carriles, cero
  errores a 55.4 Gb/s.

## De 2.5 a 32 GT/s

Todos los resultados de esta sección son **en simulación**, 28 de noviembre de
2026.

{{< fig "pcie-speed.es.svg" "Negociación de velocidad entre dos puertos con relojes independientes: el enlace termina en la velocidad más alta que soportan ambos lados. En simulación." >}}

- Dos puertos, cada uno con su propio reloj, **arrancan a 2.5 GT/s, se dicen qué
  velocidades soportan y pasan a la más alta en común con un solo cambio de
  velocidad**, sin volver al inicio del entrenamiento.
- **Combinaciones probadas:** ambos hasta 32 GT/s → 32; 16 contra 32 → 16; 32
  contra 8 → 8; 5 contra 32 → 5; solo 2.5 contra 32 → se queda en 2.5.
- **Desde 8 GT/s los puertos se ecualizan primero:** cada lado prueba diez
  ajustes de transmisor del otro, su receptor califica cada uno y, carril por
  carril, se queda con el mejor. En la prueba cada carril quiere un ajuste
  distinto, y cada transmisor termina en el que se le pidió.
- **Después del cambio:** datos en ambos sentidos sin nada malo ni perdido, un
  reentrenamiento sin un segundo cambio de velocidad, y enlace apagado y
  encendido de nuevo.

## Dónde está

{{< fig "pcie-status.es.svg" "Cada parte de PCIE_G5 y su estado al 30 de noviembre de 2026, con el tipo de evidencia de cada una." >}}

| Parte | Estado al 30 nov 2026 | Evidencia |
|---|---|---|
| Capa física para 8 / 16 / 32 GT/s (128b/130b), 1–16 carriles | Escrita | **En silicio** a 4 × 16 Gb/s; todas las velocidades y anchos en simulación |
| Interfaz con los transceptores (alineación de bits, cruce de reloj, alineación de carriles) | Escrita | **En silicio** |
| Entrenamiento del enlace, primera parte: sube solo, negociación de ancho, recuperación | Escrita | **En silicio**: autoprueba y una hora, cero errores, cero recuperaciones; repetido el 30 nov con el código actual |
| Capa física para 2.5 / 5 GT/s (8b/10b), 1–16 carriles | Escrita | En simulación; timing cerrado en FPGA con 4 y 16 carriles |
| Entrenamiento con todas las velocidades: arranque a 2.5 GT/s, negociación y cambio de velocidad | Escrita | En simulación: velocidad final de 2.5, 5, 8, 16 o 32 GT/s según lo que soporten ambos lados |
| Ecualización (las cuatro fases) | Escrita | En simulación: cada transmisor termina en el ajuste que pidió el receptor del otro lado |
| Capa física completa en un bloque, 4 y 16 carriles | Escrita | Timing cerrado en FPGA a 250 MHz en ambos anchos (Gen5 necesita 246) |
| Capa de enlace de datos (reenvío, control de flujo) | Sin empezar | |
| Capa de transacciones, espacio de configuración, roles Root Complex / Endpoint | Sin empezar | |
| Prueba contra un dispositivo PCIe comercial | Hito posterior | Necesita otra placa |

**Tamaño y ritmo:** empezó el 27 de noviembre de 2026; dos días después, unas
5,600 líneas de VHDL-2008 en 28 archivos de diseño, más unas 3,450 líneas de
testbenches. **82 corridas de simulación automatizadas, todas pasan:** 1, 2, 4,
8 y 16 carriles, las cinco velocidades de línea, dos extremos con relojes
independientes con hasta ±5000 ppm de diferencia, desfase entre carriles,
errores de bit inyectados, secuencias ordenadas dañadas, enlaces que se
estrechan y se vuelven a ensanchar, y el diseño de prueba que corre en la
placa.

## Timing

{{< fig "pcie-timing.es.svg" "Timing en la FPGA AMD Versal xcve2302-1LP, fuera de contexto. En esta arquitectura Gen5 necesita unos 246 MHz y Gen4 unos 123 MHz." >}}

- **Capa 128b/130b, 4 carriles:** 286 MHz. La primera versión llegó a 138 MHz;
  una ronda de rediseño después, 286 MHz, con la lógica reducida de 10.7k a
  8.3k LUT.
- **Capa 8b/10b:** 270 MHz con 16 carriles. Tres rondas llevaron el margen de
  16 carriles de 0.007 ns a 0.298 ns.
- **Capa física completa con entrenamiento y ecualización:** 4 carriles cierran
  a 265 MHz, unos 26,000 LUT; **16 carriles cierran a 250 MHz sin ninguna ruta
  fallida**, unos 100,000 LUT, dos tercios de esta FPGA.

## Límites, con honestidad

- **Solo existe la capa física.** Un controlador PCIe completo necesita las
  capas de enlace de datos y de transacciones.
- **En silicio hasta ahora:** 4 carriles a 16 Gb/s, el núcleo contra sí mismo
  por el lazo interno de los transceptores. Sin conector, sin cable, sin
  dispositivos de otro fabricante.
- **El arranque a 2.5 GT/s, el cambio de velocidad y la ecualización solo están
  demostrados en simulación.** La placa disponible hoy no puede cambiar su
  velocidad de línea en marcha, y está limitada a cuatro carriles y a velocidad
  Gen4.
- **En la prueba de ecualización, la calificación del receptor viene de un
  modelo,** no de un transceptor real.
- **Las simulaciones ponen al núcleo contra sí mismo.** Demuestran que es
  consistente, no que sea compatible con dispositivos de otros fabricantes.
- **Diseñado para PCI Express de Gen1 a Gen5; las pruebas de compatibilidad con
  dispositivos comerciales son un hito posterior.**
- **Los retimers** en el camino todavía no están soportados.

## Hoja de ruta

1. **Hecho, 27 nov 2026, primer silicio:** 4 carriles a 16 Gb/s, enlace
   entrenado por el núcleo, una hora con cero errores, autorreparación medida.
2. **Hecho en simulación, 28 nov 2026, capa física completa:** las cinco
   velocidades, negociación de velocidad, ecualización.
3. **Hecho, 30 nov 2026, timing de la capa física completa cerrado con 16
   carriles.** Siguiente: ecualización en cada escalón de la subida; la prueba
   en placa por un cable externo.
4. **Capa de enlace de datos con reenvío tolerante a la radiación.**
5. **Capa de transacciones** sobre la red de 512 bits del chip
   ([NOC_512](/es/projects/noc-512/)), Root Complex y Endpoint en un solo núcleo.
6. **Más funciones contra la radiación:** retirar un carril dañado sin tirar el
   enlace, monitoreo de salud por carril, reenlace rápido tras una
   perturbación.
7. **Membresía en PCI-SIG y especificación;** pruebas contra dispositivos
   comerciales en una placa con conector PCIe y reloj de referencia de 100 MHz.
8. **Gen5 y 16 carriles en una placa FPGA más grande**, y después el silicio del
   Exxo A1.

## Parte de la familia IP de Hercoss

PCIE_G5 se une a los [núcleos IP de Hercoss](/es/projects/ip-core-family/) que
forman el Exxo A1: el procesador [RV128IMAC](/es/projects/rv128imac/), la red en
chip que se repara sola [NOC_512](/es/projects/noc-512/), el núcleo
[Ethernet de 1.6 Tb/s](/es/projects/eth-1t6/) y el controlador de memoria que se
repara solo [DDRC_72](/es/projects/ddrc-72/). La misma idea los une a todos:
**un chip para el espacio que sigue funcionando cuando lo golpea una
partícula**, diseñado en Europa, en casa.

¿Le interesa el HERCOSS Exxo A1 o PCIE_G5?
[adrian@hercoss.com](mailto:adrian@hercoss.com) ·
[Invertir en Hercoss →](/es/invest/)
