---
title: "PQ_LSL: seguridad post-cuántica para el HERCOSS Exxo A1"
layout: article
weight: 9
estado: "La versión 0.13.1 corre en una FPGA AMD Versal a 250 MHz · la aritmética de un descifrado ML-KEM-1024, hasta el mensaje, sobre datos protegidos · fuente aleatoria en el chip para las máscaras · pruebas de una hora superadas (3 dic 2026) · técnicas de implementación en análisis de patente"
hidecover: true
seotitle: "PQ_LSL: nodo de seguridad post-cuántica para hardware espacial, ML-KEM y ML-DSA — Hercoss"
summary: "El núcleo aritmético post-cuántico del nodo de seguridad del HERCOSS Exxo A1, construido sobre los estándares del NIST ML-KEM y ML-DSA. Cada valor secreto se guarda en cuatro carriles separados con un código corrector de errores, así que una sola estructura sirve para dos cosas: proteger los secretos y tolerar las perturbaciones por radiación. En una FPGA AMD Versal a 250 MHz ya lleva la aritmética de un descifrado ML-KEM-1024 desde un secreto protegido hasta el mensaje de 256 bits, y toma sus máscaras de su propia fuente aleatoria en el chip. En cada prueba de una hora completada en la placa no se leyó ni un solo valor equivocado."
datos:
  - "ML-KEM-1024 · ML-DSA-87 · SLH-DSA"
  - "Corre en FPGA AMD Versal, 250 MHz"
  - "Aritmética del descifrado hasta el mensaje, en la placa"
  - "256 / 256 bits del mensaje coincidieron"
  - "Fuente aleatoria en el chip: 0.82 – 0.91 bit/muestra medidos"
  - "Sin fuga de primer orden en simulación"
  - "4 carriles en lugar de 6 rutas de datos"
  - "En análisis de patente"
---

{{< stats >}}
{{< stat "256 / 256" "bits del mensaje recuperados en la placa a partir de datos protegidos: la aritmética de un descifrado ML-KEM-1024, hasta el mensaje" >}}
{{< stat "0" "datos equivocados leídos, en cada prueba de una hora completada en la placa desde el 30 de noviembre" >}}
{{< stat "0.82–0.91" "bit de min-entropía por bit en bruto de la fuente aleatoria en el chip, medido con la herramienta NIST SP 800-90B tras un arranque en frío y tras una hora de carga (el diseño supone 0.5)" >}}
{{< stat "4 días" "desde la primera corrida en la FPGA hasta la aritmética del descifrado y una fuente aleatoria en el chip, cada versión con su prueba de una hora en la placa" >}}
{{< /stats >}}

{{< aviso "En análisis de patente" >}}
Varias técnicas de implementación del nodo de seguridad del A1 están en
análisis de patente y no se describen en esta página. Los diagramas muestran la
idea, nunca el mecanismo. Los detalles llegarán cuando ese análisis termine.
{{< /aviso >}}

## Nuevo, 3 de diciembre: de un secreto protegido hasta el mensaje

**PQ_LSL ya lleva en la placa la aritmética de un descifrado ML-KEM-1024 desde
un secreto protegido hasta el mensaje.** El secreto nunca se ensambla: se queda
repartido en cuatro carriles desde el primer producto hasta el último bit del
mensaje. Los fallos en el camino se detectan: un carril dañado se reconstruye y
una decodificación perturbada se detecta y se repite.

{{< fig "pq-chain.es.svg" "En la FPGA AMD Versal a 250 MHz: la aritmética de un descifrado ML-KEM-1024, hasta el mensaje, sobre datos protegidos. Ciclos de reloj por paso, constantes." >}}

- **Ocho polinomios protegidos lado a lado, con sumas y productos entre ellos**
  (versión 0.10). Un producto toma 5,516 ciclos de reloj (ML-KEM) y 3,340
  (ML-DSA), una suma 1,036 y 1,292, **siempre el mismo número.**
- **En la placa, el núcleo de ML-KEM calculó v − sᵀu para un vector secreto
  protegido s de cuatro polinomios,** que es la parte secreta de un descifrado
  ML-KEM-1024 antes de decodificar el mensaje, y coincidió con una referencia
  calculada a mano.
- **La primera operación no lineal: decodificar el mensaje sobre datos
  protegidos,** con una revisión de consistencia integrada (versión 0.11.1).
  **Los 256 bits del mensaje que produjo, aún en forma protegida, coincidieron
  con el mensaje elegido por la prueba.**
- **El mensaje sale de la decodificación en dos formas protegidas** (versión
  0.12): la que se usa para la aritmética y la que necesita una función hash
  para los pasos siguientes.
- **Cada parte protegida se procesa en su propio ciclo de reloj** (versión
  0.12.1). Una decodificación toma 49,164 ciclos de reloj, 0.2 ms a 250 MHz,
  constantes. La versión 0.13.1 le da más margen de timing a la decodificación:
  +0.157 ns a 250 MHz.

**Prueba de una hora superada (versión 0.13.1):** 2.73 millones de comandos en
el núcleo de ML-KEM, 76,250 decodificaciones, 17,244 de ellas perturbadas a
propósito, detectadas por la revisión y repetidas; **ningún dato equivocado
leído.**

Esto es la aritmética del descifrado, hasta el mensaje, no un desencapsulado
ML-KEM completo: el secreto aún no se muestrea como indica el estándar, los
textos cifrados no se comprimen, y el hash y el re-cifrado no están
implementados.

## Nuevo, 3 de diciembre: una fuente aleatoria en el chip para las máscaras

El enmascaramiento vale lo que valen sus números aleatorios. **La versión 0.13
lleva al chip su propia fuente aleatoria,** construida con osciladores en
anillo, con las pruebas de salud continuas de NIST SP 800-90B en cada bit en
bruto y un generador rápido sembrado por ella. **Los núcleos no operan mientras
la fuente no esté sana.**

{{< fig "pq-trng.es.svg" "Versiones 0.13 y 0.13.1 en la FPGA AMD Versal: fuente aleatoria en el chip con pruebas de salud SP 800-90B; 0.82 a 0.91 bit/muestra medidos con la herramienta del NIST en el prototipo FPGA, tras un arranque en frío y tras una hora de carga." >}}

- **0.82 a 0.91 bit de min-entropía por bit en bruto,** medido en la TE0950 con
  la herramienta de evaluación de entropía NIST SP 800-90B: 0.87 tras un
  arranque en frío, y 0.91 (núcleo de ML-KEM) y 0.82 (núcleo de ML-DSA) justo
  después de una hora a plena carga. El diseño supone 0.5, así que incluso el
  valor más bajo deja un margen amplio.
- **Prueba de una hora superada con cada máscara tomada de esta fuente**
  (versión 0.13.1): **la fuente resembró los generadores unas 44 millones de
  veces por núcleo sin una sola alarma de salud,** y **no se leyó ningún dato
  equivocado.**
- **Tamaño (versión 0.13.1, con la fuente aleatoria):** 12,150 LUT el núcleo de
  ML-KEM, 13,996 el de ML-DSA. Timing cumplido a 250 MHz con +0.157 ns de margen
  de setup.

Solo las pruebas de salud siguen SP 800-90B. La fuente no está validada ni
certificada, la temperatura durante las mediciones no se controló ni se midió,
y está pensada para máscaras, no para claves.

## Pruebas de fuga en simulación

Antes de cualquier medición en hardware, el diseño se revisa en simulación: se
registra la actividad de registros de todo el núcleo con un secreto fijo y con
secretos aleatorios, y se comparan con una prueba t, como hacen los laboratorios
de evaluación con trazas medidas.

{{< fig "pq-leak.es.svg" "Prueba fijo contra aleatorio sobre la actividad de registros del diseño en simulación, 1,000 trazas por mitad. No es una medición en hardware." >}}

- **Aritmética (versión 0.9):** mayor valor t de primer orden 3.68 en el núcleo
  de ML-KEM y 3.91 en el de ML-DSA, por debajo del límite habitual de 4.5. El
  control, con la protección desactivada, llega a 9 a 16: la prueba sí encuentra
  fugas donde las hay.
- **Decodificación del mensaje (versión 0.12.1), con cada parte procesada en su
  propio ciclo de reloj:** mayor valor t de primer orden 2.98.

**No se encontró fuga de primer orden en la simulación de la actividad de
registros; no es una medición en hardware.**

## Cuatro días en la placa

{{< fig "pq-progress.es.svg" "Cada versión del 30 de noviembre al 3 de diciembre, compilada a 250 MHz y probada en la FPGA AMD Versal con una prueba de una hora." >}}

Desde la primera corrida en la FPGA el 30 de noviembre hasta la aritmética del
descifrado y la fuente aleatoria en el chip el 3 de diciembre, **cada versión
mostrada aquí se compiló a 250 MHz, corrió en la placa y pasó una prueba de una
hora,** con cada comando leído y revisado contra una referencia.

## 1 de diciembre: la versión 0.7 multiplica un secreto protegido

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

## 30 de noviembre: corriendo en la FPGA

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
simulación y en la placa.** Desde la versión 0.5, con una revisión más fuerte
para el módulo de ML-KEM, el barrido de ML-KEM toma 569 ciclos, también sin
importar los datos.

### Compilación

- **Timing cumplido a 250 MHz:** +0.119 ns de margen de setup, +0.018 ns de
  hold.
- **Tamaño (versión 0.4):** 7,900 LUT el núcleo de ML-KEM, 16,882 LUT el de ML-DSA.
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

{{< fig "pq-status.es.svg" "Cada parte de PQ_LSL y su estado al 3 de diciembre de 2026." >}}

## Lo que aún no está demostrado

HERCOSS reporta lo que se mide.

- **Los fallos los inyectó el programa de prueba.** No es una prueba de
  radiación; no se ha hecho ninguna prueba con haz.
- **La resistencia al análisis de canales laterales (consumo,
  electromagnético) es un objetivo de diseño.** No se encontró fuga de primer
  orden en la simulación de la actividad de registros; aún no se ha medido nada
  en hardware, y nada está demostrado.
- **La fuente aleatoria es una primera versión:** solo sus pruebas de salud
  siguen SP 800-90B, no está validada ni certificada, la temperatura durante sus
  mediciones no se controló ni se midió, y suministra máscaras, no claves.
- **Las operaciones completas de ML-KEM y ML-DSA aún no están implementadas.**
  El núcleo lleva la aritmética de un descifrado ML-KEM hasta el mensaje; faltan
  el muestreo del secreto como indica el estándar, la compresión del texto
  cifrado, el hash, el re-cifrado, la generación de claves, el encapsulado y la
  firma.
- **Es un prototipo en FPGA.** El chip A1 todavía no existe en silicio.
- **Una primera prueba larga la detuvo el programa de prueba a los 47
  minutos** por un evento que después no se pudo identificar. Su causa
  probable fue una expectativa equivocada en el programa de prueba, que luego
  se reprodujo a propósito en la placa; la corrida completa de una hora pasó
  después.

## Lo que sigue

1. **El resto del desencapsulado ML-KEM-1024:** muestreo, compresión y hash
   protegido (Keccak) con re-cifrado, sobre la aritmética protegida que ya corre
   en la placa.
2. **La firma ML-DSA** sobre la misma aritmética protegida.
3. **Verificación formal de las afirmaciones de protección** sobre el netlist
   sintetizado.
4. **Mediciones de canales laterales en hardware real.**
5. **Integración en la red en chip del A1** como su nodo de seguridad, con los
   núcleos RV128IMAC como plano de control.

## Propiedad intelectual

Varias técnicas de implementación del nodo de seguridad del A1 están **en
análisis de patente** y no se describen en esta página. Los detalles llegarán
cuando ese análisis termine.

¿Le interesa el HERCOSS Exxo A1 o su nodo de seguridad?
[adrian@hercoss.com](mailto:adrian@hercoss.com) ·
[Invertir en Hercoss →](/es/invest/)
