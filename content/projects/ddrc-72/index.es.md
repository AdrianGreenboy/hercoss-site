---
title: "DDRC_72: el controlador de memoria que se repara solo, DDR4 hoy y DDR5 después"
layout: article
weight: 7
estado: "DDR4 verificado en simulación · 240 / 240 corridas, 0 violaciones de timing JEDEC · DDR5 en la hoja de ruta"
hidecover: true
seotitle: "DDRC_72: controlador de memoria DDR4 / DDR5 tolerante a la radiación que se repara solo, para el espacio — Hercoss"
summary: "El controlador de memoria propio de Hercoss para el HERCOSS Exxo A1: 64 bits de datos más 8 de ECC para hasta 128 GiB, en una versión COTS y otra endurecida contra radiación a partir del mismo código; la endurecida sigue funcionando y se repara sola tras un latch-up o la pérdida permanente de parte de su propia lógica. DDR4 hoy, en extensión a DDR5, para que el mismo chip use la memoria que existe hoy para el espacio y la memoria hacia la que va la industria."
datos:
  - "64 + 8 bits, hasta 128 GiB"
  - "Sobrevive a un chip de memoria muerto"
  - "Repara su propia lógica (rad-hard)"
  - "240 / 240 corridas, 0 violaciones de timing"
  - "DDR4 hoy · DDR5 después"
---

{{< stats >}}
{{< stat "240 / 240" "corridas aleatorizadas de simulación pasan; en cada una muere un chip de memoria y se planta una fila atascada" >}}
{{< stat "0" "violaciones de timing JEDEC, revisadas por un monitor de protocolo independiente" >}}
{{< stat "1 chip" "puede fallar por completo y los datos siguen regresando correctos" >}}
{{< stat "DDR4 + DDR5" "un solo motor de confiabilidad para ambas generaciones: DDR4 hoy, DDR5 en la hoja de ruta" >}}
{{< /stats >}}

{{< aviso "Solicitudes de patente en preparación" >}}
Varias innovaciones de DDRC_72 se están preparando para solicitudes de
patente. Esta página dice lo que logra cada función, nunca cómo funciona.
{{< /aviso >}}

## Qué es

DDRC_72 es **el IP de controlador de memoria propio de Hercoss para el chip
[HERCOSS Exxo A1](/es/projects/hercoss-exxo-a1/)**: un controlador para **64 bits
de datos más 8 bits de corrección de errores y hasta 128 GiB**, escrito desde
cero en VHDL-2008. Viene en **dos versiones a partir del mismo código**: una
COTS y otra endurecida contra radiación que **sigue funcionando, y se repara
sola, tras un latch-up o la pérdida permanente de parte de su propia lógica.**

**Hoy es DDR4 y se está extendiendo a DDR5**, para que el mismo chip pueda usar
la memoria que existe hoy para el espacio y la memoria hacia la que va la
industria.

{{< fig "ddr-block.es.svg" "DDRC_72 a nivel de bloques: de la red en chip a la DRAM, con la corrección de errores y el motor de confiabilidad junto a la ruta de datos. La PHY analógica no forma parte de este IP." >}}

## Por qué la memoria es el punto débil en órbita

**Todo procesador es tan confiable como su memoria.** En órbita, las partículas
invierten bits, bloquean chips de memoria completos y pueden destruir
transistores. Los controladores comerciales suponen que la memoria está casi
sana y que el propio controlador nunca falla. **DDRC_72 no supone ninguna de las
dos cosas.**

Para inversionistas: el controlador de memoria y su manejo de errores están
entre las partes de un sistema en chip más difíciles de comprar para el
espacio. Tener este IP propio elimina del A1 **una dependencia de licencias y una
dependencia de control de exportaciones.**

## Tres capas de protección

### Corrección de errores

- **Sobrevive a la falla completa de un chip de memoria** (chipkill) con piezas
  x4, y después corrige un error adicional una vez que se conoce el chip
  fallido.
- Un modo clásico que corrige un error y detecta dos, para piezas x8.
- **Los datos que no se pueden corregir quedan marcados**, para que nunca se
  confundan después con datos buenos. En cada caso simulado de doble falla, el
  controlador reportó un error al bus en lugar de devolver datos equivocados en
  silencio.
- Un modelo de referencia exacto bit a bit revisa el decodificador de hardware.

{{< fig "ddr-chipkill.svg" "Un chip de memoria de la palabra falla por completo; el controlador sigue entregando datos correctos. Concepto." >}}

### Confiabilidad que se administra sola, sin software

- **Scrubbing en segundo plano que se acelera solo** cuando sube la tasa de
  errores, por ejemplo durante un evento de partículas solares, y scrubbing
  extra alrededor del punto donde se acaba de encontrar un error.
- **Diagnóstico de fallos en el chip:** el controlador distingue una partícula
  de paso, una fila que falla y un chip que falla, y reacciona solo. Las
  perturbaciones transitorias se reparan, **una fila que falla se sustituye por
  una de repuesto mientras sigue el tráfico**, y un chip que falla sale de la
  ruta de datos.
- Recuperación de interrupciones funcionales de un chip de memoria, reparación
  post-encapsulado por software, registro de errores e interrupciones.

{{< fig "ddr-scrub.svg" "Ilustración del comportamiento: el esfuerzo de scrubbing sigue al entorno de radiación. No a escala; sin datos de vuelo." >}}

### Un controlador que se repara solo (versión endurecida)

- Tras un **latch-up**, la parte afectada del controlador se apaga, se enfría,
  se prueba y vuelve a sincronizarse con las demás **sin detener el tráfico de
  memoria y sin violar el timing de la DRAM.**
- Una parte **destruida de forma permanente** se detecta, se retira y la
  sustituye un repuesto.
- Los pines de la DRAM se mantienen en un estado seguro si no hay ninguna
  parte sana disponible.

{{< fig "ddr-islands.es.svg" "La versión endurecida a nivel de bloques: islas redundantes, un repuesto en frío y salidas votadas. Solicitudes de patente en preparación." >}}

## Qué es nuevo

1. **Un controlador que se repara solo.** La lógica redundante es común. Lo
   difícil es reincorporar una copia reparada a un controlador de DRAM en
   marcha, sincronizada, sin romper las reglas de timing de la memoria, y aquí
   se hace en hardware.
2. **Primero verificar, luego confiar.** Una parte que estuvo apagada se prueba
   antes de poder votar otra vez, y se retira para siempre si sigue fallando.
3. **Scrubbing que sigue al clima espacial.** El controlador estima el flujo de
   partículas a partir de sus propias estadísticas de errores y se adapta.
4. **Diagnóstico de fallos en el chip.** Distingue una partícula de paso, una
   fila que muere y un chip que muere, y elige la reparación más barata para
   cada caso.
5. **Reparación de filas en marcha.** Una fila que falla se mueve a una de
   repuesto mientras el sistema sigue trabajando.
6. **Los datos perdidos siguen reconocibles como perdidos.** Los errores no
   pueden convertir una palabra perdida en algo que parezca válido.

## DDR4 hoy, DDR5 después

{{< fig "ddr-gen.es.svg" "Un controlador, dos generaciones de memoria. DDR4 existe hoy; DDR5 está en la hoja de ruta. El motor de confiabilidad es el mismo para ambas." >}}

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

**Planeado para DDR5:** dos controladores de subcanal de 40 bits detrás de una
sola entrada AXI, DDR4 o DDR5 seleccionable al compilar y por registro, el
mismo código de corrección de errores recortado al ancho del subcanal, el
manejo de refresco de DDR5 y el bus de administración del módulo. La
arquitectura está decidida; la implementación no ha empezado.

## Verificado por las malas

{{< fig "ddr-matrix.es.svg" "La campaña aleatorizada de la versión COTS: 6 modos de configuración × 40 semillas, todas pasan, en simulación." >}}

- **240 corridas aleatorizadas, todas pasan:** 6 modos de configuración
  (política de página abierta o cerrada, ambos modos de corrección de errores,
  dos mapas de direcciones, hashing de bancos sí o no) × 40 semillas.
- **Cero violaciones de timing JEDEC,** reportadas por un monitor de protocolo
  independiente dentro del modelo de memoria.
- **Cada corrida es hostil:** inyecta perturbaciones, mata un chip de memoria
  completo, planta una fila atascada y revisa cada byte leído.
- **La campaña encontró errores reales antes que cualquier cliente:** un
  bloqueo activo del planificador, un desbordamiento de cola que perdía una
  petición y dos debilidades en la clasificación de fallos. Los cuatro están
  corregidos.
- **Versión endurecida:** la regresión completa (perturbación, latch-up, isla
  destruida) pasó en una revisión anterior; el barrido de semillas de la
  revisión actual está en curso.
- **Síntesis en FPGA** en AMD Versal VE2302, fuera de contexto: unos 78,500 LUT
  a 125.5 MHz, de una revisión anterior, por medirse de nuevo. Objetivo
  150 MHz.

{{< detalle "Para los amantes de los chips" >}}
VHDL-2008 puro, sin IP de fabricantes, simulado con el simulador de código
abierto GHDL, el mismo código para FPGA y ASIC. Un planificador de dos etapas y
un decodificador Reed-Solomon segmentado en 11 etapas. Hacia el chip es un
esclavo AXI4 con datos de 512 bits, una línea de caché por ciclo, más una
interfaz de registros AXI4 aparte; hacia la PHY, una interfaz tipo DFI.
Diseñado según las reglas de comandos y timing de JEDEC DDR4, revisadas por un
monitor de protocolo en simulación.
{{< /detalle >}}

## Estado, sin rodeos

| | |
|---|---|
| Controlador DDR4, versión COTS | **Verificado en simulación:** 240 / 240 corridas, 0 violaciones de timing JEDEC |
| Versión endurecida | Regresión completa superada en una revisión anterior; barrido de semillas actual en curso |
| Síntesis en FPGA | Unos 78,500 LUT a 125.5 MHz (revisión anterior, por medirse de nuevo) |
| Autoprueba en placa, versión COTS, Trenz TE0950 | El diseño existe; aún no ha corrido en hardware |
| DDR5 | Arquitectura decidida; implementación sin empezar |
| PHY analógica | No forma parte de este IP |

*Solo verificado en simulación: todavía sin DRAM real, sin silicio y sin
pruebas de radiación. La versión endurecida no cabe en la FPGA actual, así que
solo se verifica en simulación. Las normas JEDEC son de pago; los valores de
timing de la configuración por defecto se revisarán contra los documentos
oficiales antes de cualquier tape-out.*

## Hoja de ruta

1. **DDR5:** dos subcanales de 40 bits detrás de una sola entrada AXI, DDR4 o
   DDR5 seleccionable al compilar y por registro.
2. **Timing y área:** 150 MHz en la FPGA actual; DDR5 necesita un reloj de
   controlador bastante más rápido.
3. **Corrida en hardware** de la versión COTS en la Trenz TE0950 (AMD Versal
   VE2302).
4. **Campañas más largas** para la versión endurecida; pruebas dirigidas para
   más rangos y velocidades más altas.
5. **PHY:** no forma parte de este IP. Para DDR5 necesita un proceso más
   avanzado que el nodo abierto de 130 nm usado en el trabajo inicial del A1;
   es un punto abierto.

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
[All About Circuits, DDR4 de 16 GB endurecida contra radiación](https://www.allaboutcircuits.com/news/teledyne-e2v-adds-16-gb-variant-rad-hard-ddr4-memory-portfolio/)
