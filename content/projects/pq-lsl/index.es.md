---
title: "PQ_LSL: seguridad post-cuántica para el HERCOSS Exxo A1"
layout: article
weight: 9
estado: "La versión 0.7 corre en una FPGA AMD Versal a 250 MHz · secreto protegido × polinomio público en la placa · pruebas de una hora superadas (1 dic 2026) · técnicas de implementación en análisis de patente"
hidecover: true
seotitle: "PQ_LSL: nodo de seguridad post-cuántica para hardware espacial, ML-KEM y ML-DSA — Hercoss"
summary: "El núcleo aritmético post-cuántico del nodo de seguridad del HERCOSS Exxo A1, construido sobre los estándares del NIST ML-KEM y ML-DSA. Cada valor secreto se guarda en cuatro carriles separados con un código corrector de errores, así que una sola estructura sirve para dos cosas: proteger los secretos y tolerar las perturbaciones por radiación. Ahora corre en una FPGA AMD Versal a 250 MHz: en una prueba de una hora por núcleo se detectaron y reconstruyeron más de 1.7 millones de carriles dañados, y no se leyó ni un solo valor equivocado."
datos:
  - "ML-KEM-1024 · ML-DSA-87 · SLH-DSA"
  - "Corre en FPGA AMD Versal, 250 MHz"
  - "5.3 M comandos, 0 datos equivocados"
  - "Tiempo constante: barrido de 567 ciclos"
  - "Secreto × polinomio público en la placa"
  - "4 carriles en lugar de 6 rutas de datos"
  - "En análisis de patente"
---

{{< stats >}}
{{< stat "250 MHz" "dos núcleos en un bitstream en una FPGA AMD Versal, uno para ML-KEM y otro para ML-DSA" >}}
{{< stat "0" "datos equivocados leídos en 5.3 millones de comandos, una hora en cada núcleo" >}}
{{< stat "47,000" "productos de un secreto protegido por un polinomio público por núcleo en una hora (versión 0.7), sin datos equivocados" >}}
{{< stat "567" "ciclos de reloj por barrido, siempre: limpio, reparado o rechazado, en la placa igual que en simulación" >}}
{{< /stats >}}

{{< aviso "En análisis de patente" >}}
Varias técnicas de implementación del nodo de seguridad del A1 están en
análisis de patente y no se describen en esta página. Los diagramas muestran la
idea, nunca el mecanismo. Los detalles llegarán cuando ese análisis termine.
{{< /aviso >}}

## Nuevo, 1 de diciembre: la versión 0.7 multiplica un secreto protegido

**La versión 0.7 añade la multiplicación de un polinomio secreto protegido por
un polinomio público,** la operación que necesitan el desencapsulado de ML-KEM
y la firma de ML-DSA. **En la placa, el núcleo calculó el producto s·u de un
secreto protegido s y un público u, y coincidió con una referencia calculada a
mano.**

{{< fig "pq-product.es.svg" "La versión 0.7 en la FPGA AMD Versal a 250 MHz: ciclos por producto, tamaño y margen de timing frente a la versión 0.6." >}}

- **Un producto toma 5,260 ciclos de reloj (ML-KEM) y 3,084 (ML-DSA),
  constantes.**
- **Timing cumplido a 250 MHz con +0.209 ns de margen de setup,** más que la
  versión 0.6 (+0.119 ns).
- **Tamaño:** 10,453 LUT el núcleo de ML-KEM, 18,253 el de ML-DSA.

{{< fig "pq-v07soak.es.svg" "Prueba de una hora de la versión 0.7 por núcleo en la FPGA. Fallos inyectados por el programa de prueba." >}}

**Prueba de una hora superada en ambos núcleos:** 2.70 millones de comandos
por núcleo, 933,000 carriles dañados detectados y reconstruidos por núcleo,
47,000 productos por núcleo, **ningún dato equivocado leído.** Las operaciones
completas de ML-KEM y ML-DSA aún no están implementadas.

## Nuevo, 30 de noviembre: corriendo en la FPGA

**PQ_LSL ya corre en hardware.** Un solo bitstream en una AMD Versal VE2302
(placa Trenz TE0950) lleva dos núcleos, uno para el módulo de ML-KEM
(q = 3329) y otro para el de ML-DSA (q = 8380417), **ambos a 250 MHz.** Un
programa de prueba en el procesador de la placa carga un polinomio secreto,
ejecuta comandos, daña valores guardados a propósito y, después de cada
comando, lee los cuatro carriles y los compara con la referencia de FIPS 203 /
FIPS 204 calculada en software.

{{< fig "pq-board.es.svg" "Cómo funciona la prueba en placa: el programa de prueba maneja ambos núcleos y revisa cada resultado contra la referencia FIPS. En la FPGA." >}}

El núcleo tiene tres comandos: **barrido** (revisar el polinomio completo y
reparar un carril dañado), **transformada teórico-numérica directa (NTT)** y
**NTT inversa.**

### Una hora por núcleo, cada comando revisado

{{< fig "pq-soak.es.svg" "Prueba de una hora por núcleo en la FPGA AMD Versal a 250 MHz. Cada comando leído y revisado. Fallos inyectados por el programa de prueba." >}}

| Prueba de una hora, en la FPGA | Núcleo ML-KEM | Núcleo ML-DSA |
|---|---|---|
| Comandos | 2,658,170 | 2,658,031 |
| Barridos | 1,786,995 | 1,787,519 |
| Carriles dañados detectados y reconstruidos | 894,561 | 893,531 |
| Transformadas revisadas contra FIPS 203 / 204 | 871,141 | 870,478 |
| Carriles retrasados, reportados | 141,831 | 141,440 |
| Fallos en el estado de control, detectados | 282,232 | 282,367 |
| **Datos equivocados leídos** | **0** | **0** |

**Resultado: pasa.** Los fallos probados:

- **Un carril dañado:** el núcleo nombra el carril y lo reconstruye.
- **Dos carriles dañados:** el núcleo lo reporta y no escribe nada.
- **Un carril dañado antes de una transformada,** de modo que el daño se
  extiende por todo el carril: lo repara el siguiente barrido.
- **Una copia del estado de control alterada:** sin efecto en el resultado,
  contada. El estado de control se guarda en tres copias votadas.
- **Un carril retrasado durante una transformada:** reportado y reparado por
  el siguiente barrido.

### Tiempo constante, en la placa igual que en simulación

{{< fig "pq-consttime.es.svg" "Ciclos de reloj por comando. Las cifras son idénticas en simulación y en la placa." >}}

Un barrido toma **567 ciclos de reloj, igual si los datos están limpios, si se
repara un carril o si la reparación se rechaza.** Las transformadas también
corren en un número fijo de ciclos: ML-KEM NTT directa 11,660 e inversa 14,220;
ML-DSA NTT directa 13,324 e inversa 15,884. **Las cifras son idénticas en
simulación y en la placa.**

### Compilación

- **Timing cumplido a 250 MHz:** +0.119 ns de margen de setup, +0.018 ns de
  hold.
- **Tamaño (versión 0.6):** 7,900 LUT el núcleo de ML-KEM, 16,882 LUT el de ML-DSA.
- **11 de 11 pruebas de simulación** pasaron antes de compilar. Antes, más de
  77,000 palabras de prueba se compararon una por una contra un modelo de
  referencia en simulación, con cada error de un carril localizado y reparado.

## Por qué el A1 necesita seguridad post-cuántica

{{< fig "pq-threats.es.svg" "Las tres amenazas que debe sobrevivir un chip espacial con una misión de diez años, y el único nodo de seguridad que las enfrenta juntas." >}}

**Los datos grabados hoy pueden descifrarse años después,** cuando las
matemáticas detrás de RSA y de las curvas elípticas cedan ante las computadoras
cuánticas. Para una nave con una misión de diez años, ese futuro cae dentro de
la vida del hardware. Los ataques clásicos también avanzan: en 2026 el récord
público de factorización pasó de 862 a 896 bits en pocas semanas. RSA-2048 no
se ha roto públicamente, y el A1 no depende de cuándo cambie eso: **en ningún
lugar se apoya solo en RSA o en curvas elípticas.**

En órbita, la radiación invierte bits de los secretos guardados. En tierra,
quien tenga el hardware puede medir su alimentación y sus emisiones
electromagnéticas para saber qué calcula. Un nodo de seguridad para el espacio
tiene que resolver las tres cosas a la vez.

## Estándares, no un cifrado privado

**El A1 no inventa un algoritmo de cifrado.** Un cifrado merece confianza
porque mucha gente intentó romperlo en público durante años y no pudo, y porque
se puede certificar. El A1 usa los estándares publicados por el NIST en su
nivel de seguridad más alto:

{{< fig "pq-suite.es.svg" "El conjunto de algoritmos del nodo de seguridad del A1. Todo es público y estandarizado." >}}

- **ML-KEM-1024 (FIPS 203)** para el acuerdo de claves.
- **ML-DSA-87 (FIPS 204)** para las firmas en operación.
- **SLH-DSA (FIPS 205) en la raíz de la cadena de arranque.** Una imagen debe
  llevar firmas válidas de ambas familias, así que romper una familia no abre
  el chip.
- **AES-256-GCM y SHA-3** para los datos y el hash.

**La aportación de HERCOSS está en cómo se construyen estos algoritmos en
silicio.**

## Una sola redundancia para dos amenazas

Los chips seguros normalmente pagan dos veces. Para ocultar los secretos del
análisis de consumo y electromagnético, dividen cada valor secreto en partes
aleatorias. Para sobrevivir a la radiación, triplican la lógica. Hacer ambas
cosas multiplica el hardware por seis.

{{< fig "pq-cost.es.svg" "Rutas de datos necesarias para enmascaramiento contra canales laterales más corrección de radiación. Conteo de diseño; el tamaño en FPGA de ambos núcleos está en la nota." >}}

**El nodo de seguridad del A1 guarda cada valor secreto de retícula como cuatro
valores aleatorios relacionados, cada uno en su propio carril físicamente
separado.** Cualquier carril por sí solo parece ruido. Juntos, los cuatro
forman un código corrector de errores, así que un carril golpeado por la
radiación se detecta y se reconstruye con los demás, **sin que el secreto se
ensamble nunca. Cuatro carriles hacen el trabajo de seis.**

{{< fig "pq-lanes.es.svg" "La idea: un valor secreto guardado en cuatro carriles; un carril golpeado por la radiación se reconstruye con los demás. Cómo se revisan y reconstruyen los carriles está en análisis de patente y no se muestra." >}}

La base matemática, el enmascaramiento codificado con códigos Reed-Solomon,
viene de trabajo académico publicado sobre la protección de ML-KEM en software.
**HERCOSS lo está construyendo como una arquitectura de hardware para un
entorno con radiación**, en VHDL, como parte de su propia
[familia de núcleos IP](/es/projects/ip-core-family/). Los núcleos
[RV128IMAC](/es/projects/rv128imac/) del A1 funcionan como su plano de control.

## Dónde está

{{< fig "pq-status.es.svg" "Cada parte de PQ_LSL y su estado al 1 de diciembre de 2026." >}}

## Lo que aún no está demostrado

HERCOSS reporta lo que se mide.

- **Los fallos los inyectó el programa de prueba.** No es una prueba de
  radiación; no se ha hecho ninguna prueba con haz.
- **La resistencia al análisis de canales laterales (consumo,
  electromagnético) es un objetivo de diseño.** No se ha medido ni demostrado.
- **Los números aleatorios de este bitstream de prueba vienen de un generador
  de prueba sencillo,** no de una fuente segura.
- **El núcleo cubre el almacenamiento, la revisión, la reparación y la
  transformada de polinomios secretos.** Las operaciones completas de ML-KEM y
  ML-DSA (generación de claves, encapsulado, firma) aún no están
  implementadas.
- **Es un prototipo en FPGA.** El chip A1 todavía no existe en silicio.
- **Una primera prueba larga la detuvo el programa de prueba a los 47
  minutos** por un evento que después no se pudo identificar. Su causa
  probable fue una expectativa equivocada en el programa de prueba, que luego
  se reprodujo a propósito en la placa; la corrida completa de una hora pasó
  después.

## Lo que sigue

1. **Una revisión más fuerte para el módulo de ML-KEM** y más margen de timing.
2. **Hecho, 1 de diciembre: multiplicación de un secreto protegido por un
   polinomio público** (versión 0.7). Siguiente: el desencapsulado completo de
   ML-KEM y la firma de ML-DSA sobre esa base.
3. **Hash protegido (Keccak) y una fuente aleatoria protegida.**
4. **Mediciones de canales laterales en la placa.**

## Propiedad intelectual

Varias técnicas de implementación del nodo de seguridad del A1 están **en
análisis de patente** y no se describen en esta página. Los detalles llegarán
cuando ese análisis termine.

¿Le interesa el HERCOSS Exxo A1 o su nodo de seguridad?
[adrian@hercoss.com](mailto:adrian@hercoss.com) ·
[Invertir en Hercoss →](/es/invest/)
