---
build:
  publishResources: false
title: "DDRC_72 — el controlador de memoria del HERCOSS Exxo A1"
layout: article
weight: 7
estado: "v0.9.6 publicada (17 dic 2026) · bajo consumo en DDR4 y DDR5: la memoria ociosa duerme el 91–93 % del tiempo mientras el scrubbing de errores sigue completo · regresión completa, 0 violaciones de timing · 139 MHz en síntesis FPGA · validado en simulación, aún no en silicio"
hidecover: true
seotitle: "DDRC_72: IP de controlador de memoria DDR4 y DDR5 que se repara solo, para el espacio — Hercoss"
summary: "Un controlador, DDR4 y DDR5, hecho para sobrevivir al espacio. El controlador de memoria propio de Hercoss para el HERCOSS Exxo A1 maneja ambos estándares desde un solo núcleo, hasta 128 GiB con 64 bits de datos más 8 de corrección de errores, en una versión comercial y en una versión tolerante a radiación que sigue funcionando después de que una partícula destruye parte de él. Entre noviembre y diciembre de 2026 pasó de un primer borrador a 40 MHz que llenaba el 97 % de una FPGA a un controlador de doble estándar que se repara solo, a 139.3 MHz y usando el 59 % de la misma FPGA, ganando DDR5, espejado y reparación en campo en el camino. Validado en simulación y síntesis FPGA con cero violaciones de timing JEDEC; todavía no en silicio."
datos:
  - "v0.9.6 publicada: memoria ociosa dormida 91–93 %, scrubbing completo"
  - "v0.8.2: de 256 a 14 lecturas por perturbación (18× menos)"
  - "DDR4 y DDR5 en un solo núcleo"
  - "Hasta 128 GiB · 64 + 8 bits de ECC"
  - "139.3 MHz, 3.5× la primera versión (referencia FPGA)"
  - "59 % de la FPGA, antes 97 %"
  - "0 violaciones de timing JEDEC"
  - "10 candidatos a invención"
---

{{< stats >}}
{{< stat "139 MHz" "de reloj en síntesis FPGA, 3.5× la primera versión, mientras el núcleo bajó del 97 % al 59 % del dispositivo" >}}
{{< stat "91 %" "de un periodo ocioso pasado dormida en auto-refresco (91–93 %), con el scrubbing de errores en segundo plano aún con cobertura completa: bajo consumo en DDR4 y DDR5, v0.9.6" >}}
{{< stat "18×" "menos lecturas de memoria para limpiar un impacto de partícula en la v0.8.2, publicada el 10 de diciembre con cada fallo inyectado reparado" >}}
{{< stat "0" "violaciones de timing JEDEC en todas las regresiones DDR4 y DDR5" >}}
{{< stat "10" "candidatos a invención, proceso de patente en curso; uno se midió y se descartó, otro se reserva hasta la búsqueda de antecedentes" >}}
{{< /stats >}}

{{< aviso "Proceso de patente en curso" >}}
Diez invenciones de DDRC_72 son candidatas a patente; ninguna está presentada
todavía. Esta página dice qué logra cada una, nunca cómo funciona. El
controlador está validado en simulación y síntesis FPGA, **todavía no en
silicio**.
{{< /aviso >}}

## Nuevo, 17 de diciembre: v0.9.6, memoria que duerme cuando no se necesita {#lowpower}

**DDRC_72 v0.9.6 está publicada y validada: operación de bajo consumo en DDR4 y
DDR5, sin renunciar a ninguna de sus protecciones.** Cada rango de memoria entra
en un estado de bajo consumo cuando no tiene nada que hacer y despierta a tiempo
para la siguiente petición. En la prueba, **los rangos ociosos pasaron del 91 al
93 % del tiempo dormidos en auto-refresco, y el scrubbing de errores en segundo
plano siguió visitando cada línea a tiempo.**

{{< fig "ddr-v096.es.svg" "DDRC_72 v0.9.6, publicada el 17 de diciembre de 2026. Validada en simulación; el reloj viene de la síntesis FPGA usada como referencia del chip." >}}

- **Power-down y auto-refresco, de forma automática.** En DDR4 y en DDR5. El
  software fija la política una vez; el controlador gestiona cada entrada y
  salida.
- **Aprende cuándo conviene dormir.** En lugar de un temporizador fijo, cada
  rango aprende de sus propios periodos ociosos recientes cuánto esperar antes
  de dormir, y no duerme si el tráfico haría que cada siesta fuera una pérdida.
- **Dormir sin bajar la guardia.** El scrubbing de errores en segundo plano
  mantiene toda su cobertura mientras la memoria duerme (proceso de patente en
  curso).
- **Despierta antes de que se lo pidan.** Un rango empieza a despertar mientras
  la petición aún recorre el controlador, lo que oculta casi todo el tiempo de
  despertar.
- **Medido, no estimado.** Contadores integrados informan cuánto tiempo pasó
  cada rango en cada estado de bajo consumo, así el ahorro real se puede medir
  con cualquier memoria.

{{< fig "ddr-sleep.es.svg" "Bajo consumo en DDR4 y DDR5: parte de un periodo ocioso pasada dormida, y el despertar oculto tras la petición. Solo resultados, medidos en simulación." >}}

**Validado a fondo.** Los modelos de memoria revisan cada regla de timing de
bajo consumo de los estándares JEDEC: **0 violaciones** en toda la regresión
DDR4 (16 corridas, versiones estándar y tolerante a radiación) y en cada prueba
DDR5, incluida la reparación de islas de la versión tolerante a radiación con
la memoria dormida. Incluso en la regresión DDR5 completa, dominada por tráfico
y fallos inyectados, la memoria pasó casi la mitad del tiempo en bajo consumo.

## Nuevo, 10 de diciembre: v0.8.2 publicada, con una respuesta más inteligente a los impactos de partículas

**DDRC_72 v0.8.2 está publicada y pasó su regresión completa: DDR4 y DDR5,
versiones estándar y tolerantes a radiación, cero violaciones de timing
JEDEC.** Trae una nueva respuesta a los impactos de partículas. Una partícula
puede dañar varias celdas de memoria vecinas a la vez; el controlador ahora
encuentra y repara ese daño con una fracción del trabajo. *Proceso de patente en
curso, aún no presentada: esta página muestra el resultado, nunca el método.*

{{< fig "ddr-v08.es.svg" "v0.8.2, publicada el 10 de diciembre de 2026: la nueva respuesta a impactos de partículas, medida en simulación con la regresión completa en verde." >}}

- **Una sola perturbación cuesta ahora 14 lecturas de memoria en lugar de 256**
  en la prueba DDR5: **18× menos.** Menos trabajo de fondo significa más ancho de
  banda para la aplicación y menos energía.
- **Cada fallo inyectado se encuentra y se repara** en la prueba de estrés DDR4,
  que inyecta errores sin pausa, y las lecturas de fondo del propio controlador
  bajaron cerca de una cuarta parte.
- **¿Impacto o chip que falla?** La misma respuesta distingue un impacto aislado
  de partícula de un chip que empieza a fallar, y cuenta los impactos multicelda
  como medida viva del entorno de radiación.
- **Nada se pierde bajo estrés.** Los impactos que llegan mientras se atiende
  otro esperan en una cola en lugar de saltarse.

### También publicada: v0.7.1 (9 de diciembre)

- **Una entrada más rápida al controlador.** Las peticiones se preparan un paso
  antes, sin costo en latencia.
- **Reconfiguración segura.** Un cambio de la configuración de memoria ya no
  puede tomar efecto con peticiones en vuelo; el controlador lo aplica solo
  cuando está inactivo. **Toda una clase de errores de tiempo del software queda
  cerrada por diseño.**
- Regresión completa: DDR4 12 de 12 en la versión comercial y 12 de 12 en la
  tolerante a radiación, DDR5 de uno y de dos subcanales 4 de 4 cada una, la corrida DDR5
  tolerante a radiación, **todas con 0 violaciones de timing;** 139 MHz en síntesis FPGA con
  89,100 celdas lógicas (59 % del dispositivo).

## Un controlador. DDR4 y DDR5. Hecho para sobrevivir al espacio.

DDRC_72 está entre los procesadores del chip y su memoria principal y **decide
cada comando que recibe la memoria, varias veces por ciclo del controlador.**
Está escrito desde cero en VHDL-2008 para el
[HERCOSS Exxo A1](/es/projects/hercoss-exxo-a1/) y hecho para dos mundos desde
el mismo código: un **chip comercial (COTS)** y un **chip tolerante a
radiación para el espacio, que sigue funcionando después de que una partícula
destruye parte de él.**

| Qué | Cifra |
|---|---|
| Estándares de memoria | **DDR4 y DDR5 en un núcleo**, elegidos con un pin o una opción de build |
| Capacidad | **Hasta 128 GiB** (64 bits de datos + 8 de ECC) |
| Reloj (referencia FPGA) | **139.3 MHz**, desde 40 MHz en la primera versión (**3.5×**) |
| Tamaño | **89,100 celdas lógicas (59 % del dispositivo)**, antes 97 %, y ahora con DDR5 |
| Sobrevive a | Un chip de memoria muerto, un subcanal DDR5 muerto, una isla lógica destruida (versión tolerante a radiación) |
| Estructura DDR5 | **2 subcanales independientes**, cada uno con su propio planificador |
| Errores de timing en todas las pruebas | **0 violaciones JEDEC** en todas las regresiones DDR4 y DDR5 |
| Eficiencia del planificador | **Menos del 2 %** de los comandos elegidos necesitan un reintento al emitirse |
| Estados de bajo consumo | **Power-down y auto-refresco para cada rango,** DDR4 y DDR5, de entrada y salida automática |
| Memoria ociosa dormida | **Del 91 al 93 %** de un periodo ocioso en auto-refresco, con el scrubbing en segundo plano aún con cobertura completa |
| Cartera de patentes | 12 ideas de invención documentadas; **10 mostradas como candidatas,** 1 medida y descartada, 1 reservada hasta la búsqueda de antecedentes |

## Qué hace

{{< fig "ddr-dual.es.svg" "DDRC_72 a nivel de bloques: un puerto AXI4 de 512 bits, dos carriles DDR5 independientes, espejado opcional. DDR4 o DDR5 elegido con un pin o una opción de build. El PHY analógico no forma parte de esta IP." >}}

- **Dos estándares, un núcleo.** DDR4 (JESD79-4) y DDR5 (JESD79-5) desde la
  misma IP; un top doble elige uno con un pin, **así un mismo diseño de chip
  puede salir con cualquiera de las dos memorias.**
- **Capacidad.** Hasta 128 GiB: hasta 8 rangos lógicos, memoria apilada en 3D,
  DIMM registrados de tipo servidor.
- **DDR5 bien hecho.** Los dos subcanales DDR5 funcionan como **dos carriles
  independientes**, cada uno con su cola de comandos, planificador, motor de
  refresco y decodificador de errores, detrás de un puerto AXI4 de 512 bits.
- **Corrección de errores a nivel de chip.** ECC por símbolos que **corrige la
  falla de un chip DRAM completo**, no solo bits sueltos; las escrituras
  parciales se manejan solas.
- **Automantenimiento.** Scrubbing de fondo, marcado automático de chips
  fallidos, reemplazo de filas, **reparación en campo de filas DRAM dañadas
  (post-package repair)** y protección contra rowhammer con gestión de refresco.
- **Bajo consumo.** Power-down y auto-refresco para cada rango en DDR4 y DDR5,
  una política de sueño que aprende del tráfico, scrubbing que mantiene su
  cobertura mientras la memoria duerme y contadores de permanencia para medir el
  ahorro.
- **Espejado (DDR5).** Opcionalmente cada línea se guarda en ambos subcanales:
  si una copia falla, la otra responde y la repara; **si muere un subcanal
  entero, el sistema sigue funcionando.**
- **Dos versiones.** COTS para chips comerciales; tolerante a radiación para el espacio, con
  **cuatro islas de alimentación que votan cada salida y se curan tras un
  latch-up o la destrucción de una isla.**

## El recorrido: 3.5× más rápido mientras se hacía más pequeño

{{< fig "ddr-journey.es.svg" "Del primer borrador a la v0.7.0 en síntesis FPGA en una FPGA, usada como referencia de velocidad y tamaño para el chip." >}}

En cinco semanas el núcleo pasó **de 40 MHz a 139.3 MHz (3.5×) mientras bajaba
del 97 % al 59 % de la FPGA**, y ganó DDR5 en el camino. Las dos caídas del
recorrido fueron intercambios deliberados: la primera versión DDR5 con dos
carriles completos, y luego espejado, reconstrucción y reparación en campo.
**El nuevo planificador de tres etapas recuperó la velocidad con solo 1,000
celdas lógicas más (+1.2 %)**, y 150 MHz es una meta, no una promesa.

## A qué sobrevive

El controlador está diseñado para mantener los datos correctos cuando fallan
partes del sistema de memoria o del propio chip. **Cada caso se ejercita en las
pruebas de regresión.**

{{< fig "ddr-survive.es.svg" "A qué sobrevive DDRC_72 y en qué versiones se prueba cada caso. Simulación." >}}

**Resultados medidos:**

- **2,995 errores corregidos, 0 respuestas erróneas** en una corrida de prueba
  DDR5 tolerante a radiación, ambos subcanales, todas las fases de falla.
- **40 % menos lecturas DRAM y 63 % menos escrituras** en un escenario de chip
  muerto desde la v0.6.1, al eliminar barridos de reparación redundantes: **ese
  ancho de banda vuelve a la aplicación.**
- **De 11 a 16 % menos activaciones de fila** en modo de página cerrada con el
  planificador de la v0.7.0: **menos energía por acceso.**

{{< fig "ddr-islands.es.svg" "La versión tolerante a radiación a nivel de bloques: cuatro islas que votan, una de ellas curándose. Proceso de patente en curso." >}}

## Innovación: diez candidatos, y uno que descartamos

{{< fig "ddr-patents11.es.svg" "Diez candidatos a invención, cada uno mostrado por lo que logra, más la idea descartada y una reservada. Proceso de patente en curso; ninguno está presentado." >}}

| Código | Qué logra | Área |
|---|---|---|
| D1 | Un controlador de memoria que cura su propia lógica tras daño por radiación, sin detener la memoria ni perder datos | Espacio |
| D2 | Distingue un chip de memoria moribundo de impactos aleatorios de radiación por el patrón de errores en el tiempo, y reacciona solo | Fiabilidad |
| D3 | Scrubbing de fondo que adapta su velocidad al entorno de radiación | Espacio |
| D4 | Tras el impacto de una partícula, encuentra y repara cada celda dañada con una fracción de las lecturas de memoria, y distingue un impacto de un chip que falla (v0.8.2) | Espacio |
| D5 | Saca los datos de una fila de memoria que falla mientras el sistema sigue funcionando | Fiabilidad |
| D6 | Marca los datos que se sabe perdidos para que nunca se confundan con datos válidos | Seguridad |
| D7 | Refresca la memoria DDR5 banco por banco sin pausar el resto, y convierte la protección rowhammer en un sensor de ataques | Rendimiento, seguridad |
| D8 | Mantiene un sistema DDR5 funcionando con la mitad de su canal de memoria cuando la otra mitad falla | Disponibilidad |
| D10 | Repara en campo una fila DRAM dañada y la rellena sola desde la copia espejo | Disponibilidad |
| D11 | Deja dormir a la memoria sin renunciar al scrubbing de errores en segundo plano: el nivel de protección sigue garantizado mientras baja la energía (v0.9) | Bajo consumo, fiabilidad |

**La honestidad como característica.** La idea D9, elegir mejor qué copia
espejo leer, se midió en 18 corridas de benchmark. **No dio un beneficio
repetible, así que la descartamos** como candidata a patente y la política más
simple quedó como predeterminada. Solo avanzan las ideas que los datos
respaldan.

**Lo destacado de ingeniería, v0.7.0.** El nuevo planificador de tres etapas
revisa cada comando contra el estado vivo de la memoria una última vez antes de
que salga del chip. Todas las reglas de timing de la memoria viven en un solo
lugar auditable, lo que además hace del diseño un buen candidato para una
demostración matemática (formal). Es calidad de ingeniería, no una invención.

**Hito de ingeniería, v0.9.** La política de sueño aprendida compara la energía
que ahorra una siesta con lo que cuesta despertar, usando el historial propio de
cada rango, en unos pocos pasos de hardware. Los temporizadores de sueño
adaptativos son conocidos en la literatura, así que esto es calidad de
ingeniería, no una invención.

## Probado, no prometido

{{< fig "ddr-tests96.es.svg" "La regresión completa de v0.9.6, 17 de diciembre de 2026: cada conjunto pasa con 0 violaciones de timing JEDEC." >}}

Cada versión corre contra modelos de memoria que **revisan cada comando contra
las reglas de timing JEDEC; una sola violación hace fallar la corrida. Todas
las corridas hasta hoy terminan con 0 violaciones.**

| Conjunto de pruebas | Qué cubre | Último resultado |
|---|---|---|
| Barrido DDR4, versión comercial | 8 modos de operación × 2 semillas aleatorias: página abierta y cerrada, ECC simple y a nivel de chip, mapas de direcciones, chip muerto, scrubbing, reemplazo de filas, bajo consumo (también activo desde el primer ciclo) | **16 de 16 pasan** (v0.9.6) |
| Barrido DDR4, versión tolerante a radiación | Lo mismo más perturbaciones de islas, latch-up y una isla destruida | **16 de 16 pasan** (v0.9.4), confirmado en v0.9.6 |
| DDR5, un subcanal | Refresco, refresco del mismo banco, gestión de rowhammer, arranque | **4 de 4 pasan** (v0.9.6) |
| DDR5, dos subcanales | Ambos carriles, ECC, scrubbing, marcado automático de chips, espejado, reconstrucción, reparación en campo, bajo consumo | **4 de 4 pasan** (v0.9.6) |
| DDR5 tolerante a radiación | Todo lo anterior sobre cuatro islas que votan | **Pasa** (v0.9.6), con la memoria dormida durante la reparación de islas |
| Prueba unitaria de ECC | Cada patrón de error corregible | **3,776 de 3,776** |
| Banco de latencia de lectura | Tres políticas de lectura, 4,000 lecturas cada una | v0.7.0: media de **61 ciclos de controlador**, 0 violaciones |

La síntesis FPGA en una FPGA se usa como referencia de velocidad y
tamaño para el chip; las cifras finales vendrán de la síntesis ASIC.

## Por qué importa

**Todo procesador es tan confiable como su memoria.** En órbita, las partículas
invierten bits, bloquean chips de memoria completos y pueden destruir
transistores. Los controladores comerciales suponen que la memoria está casi
sana y que el propio controlador nunca falla. **DDRC_72 no supone ninguna de las
dos cosas.**

Para inversionistas: el controlador de memoria y su manejo de errores están
entre las partes de un sistema en chip más difíciles de comprar para el
espacio. Tener este IP propio elimina del A1 **una dependencia de licencias y una
dependencia de control de exportaciones.**

### Por qué DDR5

- **La industria ya cambió.** Los tres grandes fabricantes de DRAM anunciaron
  el fin de la DDR4 de uso general y trasladan su capacidad a DDR5 y HBM. Las
  fechas de retiro se movieron al subir los precios, y siguen proveedores más
  pequeños, pero un chip que se venderá durante diez años o más no puede
  depender solo de DDR4.
- **Más memoria por chip y más velocidad.** DDR5 sube la densidad máxima por
  chip de 16 Gbit a 64 Gbit. Se lanzó con hasta 6.4 Gb/s por pin, el doble de
  los 3.2 de DDR4, y JEDEC la amplió a 8.8 Gb/s en 2024.
- **Una arquitectura que ayuda a la confiabilidad.** Un módulo lleva dos
  subcanales independientes de 40 bits (32 de datos + 8 de ECC cada uno), 32
  bancos en lugar de 16, ráfagas el doble de largas, refresco más fino,
  corrección de errores dentro de cada chip de memoria y regulación de energía
  en el propio módulo.
- **IA y procesamiento a bordo.** El procesamiento de la carga útil en órbita
  pide el ancho de banda y la capacidad de memoria que, de aquí en adelante,
  solo ofrece DDR5.

### Por qué ambas, en un solo controlador

- **La memoria espacial de hoy es DDR4.** Ya existe en el mercado DDR4
  tolerante a la radiación y calificada para el espacio, con exactamente esta
  organización de 64 + 8 bits, en piezas de 4, 8 y 16 GB. Una computadora
  espacial que se construya hoy usa DDR4.
- **La memoria comercial de mañana es DDR5.** La variante COTS del A1, y
  cualquier misión New Space con piezas comerciales, encontrará DDR5 más fácil
  de conseguir cada año.
- **Misiones distintas, un chip.** DDR4 para misiones que necesitan herencia y
  piezas calificadas; DDR5 para misiones que necesitan capacidad y ancho de
  banda. **El cliente elige la memoria, no el chip.**
- **Un seguro para la cadena de suministro.** Si una generación escasea o se
  encarece, el mismo diseño pasa a la otra. El alza de precios de DDR4 en 2025 y
  2026 muestra que esto no es teoría.
- **Un solo motor de confiabilidad para ambas.** La corrección de errores, el
  diagnóstico, la reparación y la autorreparación son comunes; solo cambia la
  capa de protocolo.

## Estado y hoja de ruta

**DDRC_72 v0.9.6 está publicada, tiene todas sus funciones para DDR4 y DDR5, bajo consumo incluido, y está validado en
simulación.** Los siguientes hitos lo convierten de un diseño validado en uno
probado en silicio.

| Hecho | |
|---|---|
| Controlador DDR4 y DDR5 | ECC a nivel de chip, scrubbing, reemplazo de filas, reparación en campo, espejado y reconstrucción |
| Versión tolerante a radiación | Cuatro islas que votan, para ambos estándares |
| Planificador de tres etapas | 139.3 MHz en la referencia FPGA |
| Regresión completa, v0.7.1 | 0 violaciones de timing |
| Reconfiguración segura (v0.7.1) | Los cambios de configuración se aplican solo con el controlador inactivo |
| Nueva respuesta a impactos (v0.8.2) | 18× menos lecturas por perturbación, cada fallo inyectado reparado; regresión completa en verde |
| Bajo consumo (v0.9.6) | Power-down, auto-refresco, política de sueño aprendida, scrubbing que mantiene su cobertura; regresión completa, 0 violaciones |

**Siguiente:**

{{< fig "ddr-road96.es.svg" "Los cinco siguientes pasos, de un diseño validado a uno probado en silicio." >}}

1. **Aún menos consumo en reposo y todos los tipos de memoria comunes (v0.9.7,
   v0.10):** tráfico dirigido para que rangos enteros sigan dormidos, soporte
   para todos los dispositivos y módulos DDR4 y DDR5 comunes, y protección de
   integridad del bus en los caminos de comandos y datos.
2. **Demostración formal (matemática)** de la revisión final de timing del
   planificador.
3. **Cada codificación de comando DDR5 revisada contra el estándar JEDEC DDR5,**
   y luego una corrida contra el modelo de un fabricante de memoria.
4. **Interfaz física DDR5 (PHY):** la capa analógica de E/S, adquirida o
   desarrollada aparte.
5. **Validación en silicio.** La placa actual de Hercoss no tiene
   memoria DDR en el lado programable, así que la primera prueba en hardware
   necesita una placa con esa memoria o el chip de prueba del A1.

*Lo que no afirmamos: que DDRC_72 ya corra en silicio o con memoria DDR5 real;
velocidades de reloj finales del chip (las cifras FPGA son una referencia); ni
que alguna patente esté presentada o concedida. Nada se ha probado bajo
radiación.*

## Parte de la familia IP de Hercoss

DDRC_72 se une a los [núcleos IP de Hercoss](/es/projects/ip-core-family/) que
forman el Exxo A1: el procesador [RV128IMAC](/es/projects/rv128imac/), la red en
chip [NOC_512](/es/projects/noc-512/), el núcleo
[Ethernet de 1.6 Tb/s](/es/projects/eth-1t6/) y el controlador PCI Express
[PCIE_G5](/es/projects/pcie-g5/). Como ellos, está diseñado en Europa, en casa:
un subsistema de memoria para el espacio que no depende de piezas con control
de exportación.

¿Le interesa el HERCOSS Exxo A1 o DDRC_72?
[adrian@hercoss.com](mailto:adrian@hercoss.com) ·
[Invertir en Hercoss →](/es/invest/)

Fuentes de los datos del mercado DDR4 y DDR5:
[TrendForce, calendario de salida de DDR4](https://www.trendforce.com/news/2025/07/09/news-ddr4-exit-timeline-unfolds-for-top-memory-makers-plans-for-samsung-sk-hynix-and-micron) ·
[Tom's Hardware, producción de DDR4 hasta 2026](https://www.tomshardware.com/pc-components/ddr4/ddr4-production-expected-to-continue-until-2026-samsung-sk-hynix-and-micron-will-continue-serving-industry-clients-for-longer) ·
[AnandTech, especificación DDR5](https://www.anandtech.com/show/15912) ·
[AnandTech, DDR5 ampliada a 8800 MT/s](https://www.anandtech.com/show/21363) ·
[Semiconductor Engineering, cinco cambios clave de los DIMM DDR5](https://semiengineering.com/five-key-changes-coming-with-ddr5-dimms) ·
[All About Circuits, DDR4 de 16 GB tolerante a radiación](https://www.allaboutcircuits.com/news/teledyne-e2v-adds-16-gb-variant-tolerante a radiación-ddr4-memory-portfolio/)
