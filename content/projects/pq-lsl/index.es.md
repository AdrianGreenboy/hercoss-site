---
build:
  publishResources: false
title: "PQ_LSL: el nodo de seguridad post-cuántica del HERCOSS Exxo A1"
layout: article
weight: 9
estado: "PQ_LSL v0.17.4 · en silicio a 250 MHz · vectores ACVP de NIST 35/35 · procesador con instrucciones de retículos en silicio · análisis de patente en curso · actualizado el 11 de diciembre de 2026"
hidecover: true
seotitle: "PQ_LSL: nodo de seguridad post-cuántica para hardware espacial, ML-KEM-1024 en silicio — Hercoss"
summary: "Un núcleo que guarda las claves secretas del chip, comprueba cada paso que da y se repara solo cuando la radiación lo golpea. La versión 0.17.4 corre en silicio en nuestro laboratorio a 250 MHz: una decapsulación ML-KEM-1024 protegida completa en 2.86 ms, 35 de 35 vectores ACVP de NIST coinciden, y una hora con 1.57 millones de fallos inyectados reparados y ninguno escapado."
datos:
  - "Procesador con instrucciones de retículos en silicio: ML-KEM 16× en cuatro días"
  - "Decapsulación ML-KEM-1024 en silicio, 250 MHz"
  - "35 / 35 vectores ACVP de NIST coinciden"
  - "2.86 ms por decapsulación protegida"
  - "1.57 M fallos inyectados reparados en una hora, 0 escapados"
  - "Nueve días de la idea a los vectores NIST"
  - "Análisis de patente en curso"
---

{{< stats >}}
{{< stat "16×" "más rápido ML-KEM-1024 en nuestro propio procesador en cuatro días, con nuevas instrucciones de retículos en silicio (de 153.4 a 9.35 ms)" >}}
{{< stat "35 / 35" "vectores ACVP de NIST de decapsulación que coinciden en silicio, 5 de ellos con textos cifrados alterados" >}}
{{< stat "2.86 ms" "por decapsulación ML-KEM-1024 protegida, el mismo tiempo con entradas válidas o alteradas" >}}
{{< stat "1.57 M" "fallos inyectados a propósito y reparados en una hora, ninguno escapó a las comprobaciones" >}}
{{< /stats >}}

{{< aviso "Análisis de patente en curso" >}}
Esta página muestra lo que logra PQ_LSL, nunca cómo lo hace. La estructura
detrás de su protección está en análisis de patente; su novedad es una
candidata, con la búsqueda de estado de la técnica aún pendiente.
{{< /aviso >}}

*Un núcleo que guarda las claves secretas del chip, comprueba cada paso que da
y se repara solo cuando la radiación lo golpea. Corriendo en silicio,
comprobado con los vectores de prueba de NIST.*

## Qué es

Todo chip que habla con el mundo exterior necesita un lugar donde vivan sus
claves secretas. Los computadores cuánticos romperán la criptografía que se usa
hoy (RSA, curvas elípticas), así que las claves de un chip lanzado en esta
década ya deben protegerse con los nuevos estándares de NIST: **ML-KEM
(FIPS 203)** para el intercambio de claves y **ML-DSA (FIPS 204)** para las
firmas.

PQ_LSL es ese lugar en el HERCOSS Exxo A1. Es un núcleo de hardware **escrito
desde cero por Hercoss,** con tres tareas que normalmente necesitan tres
técnicas separadas:

- **Mantener oculto el secreto mientras se usa.** La clave secreta nunca está
  en claro en ningún registro del núcleo.
- **Detectar fallos.** Cada paso de un cálculo se comprueba antes de usar su
  resultado; un paso que falla su comprobación se repite.
- **Sobrevivir a la radiación.** Un bit invertido por una partícula se
  encuentra y se repara en el sitio mientras el núcleo sigue trabajando. Un
  monitor distingue una perturbación ocasional de un patrón que parece un
  ataque.

**En PQ_LSL una sola estructura hace las tres cosas.** Esa es la idea en
análisis de patente, y la razón de ser del núcleo: un chip de grado espacial
necesita las tres a la vez, y apilar tres protecciones separadas cuesta área,
velocidad y energía.

## Dónde está: la versión 0.17.4 en silicio

**La versión 0.17.4 corre en silicio en nuestro laboratorio, con métodos
propios, a 250 MHz.**

{{< fig "pq-score.es.svg" "PQ_LSL v0.17.4 en silicio a 250 MHz, 8 de diciembre de 2026. Fallos inyectados a propósito por la lógica de prueba." >}}

| | |
|---|---|
| Algoritmo | **Decapsulación ML-KEM-1024**, el nivel de seguridad más alto de FIPS 203, completa en el núcleo |
| Comprobación con NIST | **35 de 35 vectores ACVP de decapsulación dan la clave de NIST**, incluidos 5 con textos cifrados alterados |
| Velocidad | **2.86 ms por decapsulación protegida**, igual con entradas válidas o alteradas |
| Resistencia | Una hora de operación continua con fallos inyectados a propósito: **5.78 millones de comandos** en los dos núcleos, cada resultado leído y comprobado |
| Autorreparación | **1.57 millones de fallos inyectados reparados** en esa hora; **ninguno escapó** a las comprobaciones |
| Números aleatorios | Fuente aleatoria en el chip con pruebas de salud: unas **44 millones de semillas por núcleo** en la hora, sin alarma |
| Segundo algoritmo | El núcleo aritmético de ML-DSA corre a su lado en la misma placa; la firma está en la hoja de ruta |
| Verificación | **19 de 19 suites de regresión**: modelos matemáticos, bancos de prueba unitarios, simulación del núcleo completo |

## Nueve días de la idea a los vectores de NIST

El primer modelo de la idea se escribió el **30 de noviembre de 2026**. Ese
mismo día la primera versión corrió en la placa. El **6 de diciembre** el
núcleo completó una decapsulación protegida entera y coincidió con los vectores
de NIST; el **8 de diciembre** la versión 0.17.4 volvió a pasar toda la suite
con cada cálculo público ya dentro del núcleo.

{{< fig "pq-timeline.es.svg" "Hitos de PQ_LSL del 30 de noviembre al 8 de diciembre de 2026." >}}

Cada versión se cierra igual antes de empezar la siguiente: **regresión en
simulación, compilación a 250 MHz, los vectores de NIST en la placa, una
autoprueba y una prueba de una hora.** Aquí no se reporta nada que no haya
pasado en silicio, salvo que diga "simulación".

## Cómo encaja en el chip

El clúster de procesadores maneja todo lo público. **El nodo de seguridad
maneja todo lo que toca una clave secreta.** En el nodo de producción el
procesador envía un texto cifrado y recibe un "listo"; la clave de sesión va
directo al cifrador que la usa y **nunca pasa por el software.**

{{< fig "pq-node.es.svg" "El nodo de seguridad del HERCOSS Exxo A1 a nivel público: qué entra, qué sale y qué nunca sale." >}}

## Un núcleo de producción, diseñado para bajo consumo

PQ_LSL está escrito como **un núcleo para un chip que se va a fabricar,** no como
un demostrador de laboratorio:

- **Cada versión se cierra como una entrega:** regresión en simulación,
  compilación a 250 MHz, los vectores de NIST en la placa, una autoprueba y una
  hora de prueba con fallos inyectados a propósito. Nada avanza hasta que todo
  pasa.
- **El netlist de producción está en la hoja de ruta,** sin acceso de prueba y
  con la interfaz de bus completa del HERCOSS Exxo A1 (versiones 0.18 a 0.21).
- **Bajo consumo por diseño.** Una sola estructura hace el trabajo que
  normalmente exige tres protecciones separadas, y apilar tres protecciones
  cuesta área, velocidad y energía. Las nuevas instrucciones del procesador
  añaden cerca del 3 % de su lógica y no cuestan velocidad de reloj. El área y el
  consumo en un proceso de silicio llegan con la síntesis de la hoja de ruta.
- **Tiempo constante donde importa:** una decapsulación protegida tarda los
  mismos 2.86 ms con entradas válidas o alteradas, y cada nueva instrucción del
  procesador tarda lo mismo sean cuales sean sus datos.

## El procesador también aprende post-cuántica

El propio procesador del A1, el [RV128IMAC](/es/projects/rv128imac/), hace la
mitad pública del trabajo: encapsulación hacia otras partes, verificación de
firmas en la cadena de arranque, manejo de protocolos. **En cuatro días de
mediciones en la placa su decapsulación ML-KEM-1024 pasó de 153.4 ms a 9.35 ms: dieciséis veces más rápida.**

{{< fig "pq-rvprog.es.svg" "Tiempo de decapsulación ML-KEM-1024 en el RV128IMAC, siete mediciones en silicio: de 153.4 ms a 9.35 ms en cuatro días." >}}

- Software de nivel de referencia: 69.9 ms.
- Hashing trasladado al nodo Keccak del chip, llamado desde un proceso Linux con
  una sola instrucción: 28.4 ms.
- Aritmética sin divisiones: 25.8 ms.
- El procesador compilado a 75 MHz: 20.7 ms.
- Nuevas instrucciones para aritmética de retículos: 15.1 ms.
- **Software reconstruido alrededor de esas instrucciones: 9.35 ms.**

De este trabajo salieron tres novedades para el procesador, **las tres
corriendo en silicio:**

- **Nuevas instrucciones para aritmética de retículos.** Procesan varios
  coeficientes de un polinomio en un registro. Validadas en silicio el 10 de
  diciembre de 2026: los tres bucles centrales de ML-KEM corren **5.1, 5.4 y 4.9 veces más rápido,** y una decapsulación completa **2.2 veces más rápido,** con resultados iguales al código estándar y al vector
  de prueba de FIPS 203. Cuestan cerca del 3 % de la lógica y nada de velocidad
  de reloj, y cada una tarda lo mismo sean cuales sean sus datos.
- **Un modo de tiempo independiente de los datos** para multiplicación y
  división, de modo que el tiempo de una operación no dice nada de sus
  operandos. Validado en silicio el 9 de diciembre de 2026.
- **El hashing como servicio del chip:** el motor Keccak es una estación que
  cualquier núcleo puede llamar, sin driver.

{{< fig "pq-rvinstr.es.svg" "Los tres bucles centrales de ML-KEM en el RV128IMAC a 75 MHz, instrucciones estándar frente a nuevas, medidos en la misma corrida en silicio." >}}

**Por ciclo de reloj, nuestro procesador ya hace más trabajo post-cuántico que
un núcleo de aplicación convencional.** Con estas instrucciones necesita 0.70 millones de ciclos de reloj para una decapsulación ML-KEM-1024; un ARM
Cortex-A72 con el mismo código C simple necesita 1.21 millones. El A72 aún
termina antes en la placa del prototipo, porque allí su reloj es trece veces más
rápido; la cifra que se traslada al silicio del A1 es el número de ciclos.

{{< fig "pq-cycles.es.svg" "Ciclos de reloj por decapsulación ML-KEM-1024, mismo código C simple: 0.70 millones en el RV128IMAC con instrucciones de retículos, 1.21 millones en un ARM Cortex-A72." >}}

**Lo siguiente para el procesador.** Un segundo conjunto de instrucciones
cubre el resto de ML-KEM: los formatos de bytes en que viajan las claves y los
textos cifrados, la compresión y descompresión, y el muestreo de ruido. Con él,
**un polinomio se queda en los registros del procesador desde los bytes en que
llega hasta los bytes en que sale.** Está verificado en simulación contra las
definiciones de FIPS 203 para cada formato y cada valor, con el mismo tiempo de
ejecución para cada entrada, y pasa los vectores de prueba de NIST por la nueva
ruta; la medición en la placa viene después. Luego, el mismo enfoque para
ML-DSA, para que el A1 verifique firmas post-cuánticas en su cadena de arranque
con su propio procesador: ese paso está diseñado y aún no construido.

{{< fig "pq-steps.es.svg" "Las instrucciones post-cuánticas del procesador: cuatro pasos en silicio, tres verificados en simulación, tres para ML-DSA diseñados." >}}

## Hacia dónde vamos: lo post-cuántico como servicio del chip

El trabajo post-cuántico lleva a hardware las dos mitades costosas de los nuevos
estándares de NIST: **el hashing y la aritmética polinómica de la criptografía
de retículos.** Las transformadas a las que apuntan las nuevas instrucciones del
procesador ocupaban el 63 % de una decapsulación en software, medido en la
placa.

{{< fig "pq-system.es.svg" "Siguiente etapa: un núcleo post-cuántico dedicado que sirve a Linux por el anillo HERCOSS, aislado de las aplicaciones que protege. En diseño." >}}

| Bloque | Estado |
|---|---|
| Motor SHA-3 / SHAKE en el anillo | **En silicio:** de 123 a 150 veces el software en la misma CPU, desde un proceso Linux |
| Instrucciones de retículos y tiempo independiente de los datos | **En silicio:** decapsulación ML-KEM-1024 en 9.35 ms en el procesador |
| Formatos de bytes, compresión, muestreo de ruido | Verificado en simulación; la placa sigue |
| Núcleo post-cuántico dedicado que sirve a Linux por el anillo | En diseño; el intercambio de claves completo se medirá de extremo a extremo en silicio |
| Los dos hilos del núcleo post-cuántico calculando a la vez | En diseño; apunta a cerca del doble de rendimiento por núcleo con poca área extra |

**Por qué importa.** NIST publicó los primeros estándares post-cuánticos, ML-KEM
(FIPS 203) y ML-DSA (FIPS 204), en agosto de 2024. Los datos grabados hoy podrán
descifrarse cuando maduren los computadores cuánticos, así que la migración
empieza ya. Los nuevos algoritmos son más pesados que RSA y las curvas
elípticas; **un núcleo que los ejecute rápido, en tiempo constante y aislado de
las aplicaciones que protege** es lo que necesitarán satélites, redes y
dispositivos de borde. Nuestra meta es el núcleo RISC-V más rápido para
criptografía post-cuántica.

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

## Lo que sigue

{{< fig "pq-road.es.svg" "Versiones 0.18 a 0.22: el camino al nodo de producción." >}}

| Versión | Contenido |
|---|---|
| 0.18 | Un comando por operación: todo el proceso corre dentro del nodo |
| 0.19 | Ciclo de vida de claves: claves generadas y guardadas dentro del nodo; encapsulación |
| 0.20 | Puerto de clave y cifrador protegido: la clave de sesión nunca llega al software |
| 0.21 | Netlist de producción sin acceso de prueba; interfaz de bus completa |
| 0.22 | Mayor orden de protección, seleccionable por variante de producto (comercial, tolerante a radiación) |

En paralelo: una evaluación independiente de la protección (análisis a nivel
de compuertas y trazas medidas), síntesis para un proceso de silicio para
obtener área y consumo, y la búsqueda de estado de la técnica para la patente.

## Estado honesto

- **La versión en la placa es una versión de prueba:** un procesador anfitrión
  la conduce paso a paso y puede inyectar fallos. El nodo de producción elimina
  ese acceso (versiones 0.18 a 0.21).
- **Los fallos de las pruebas de resistencia los inyecta la lógica de
  prueba.** El núcleo aún no ha estado en un haz de radiación.
- **La protección contra ataques físicos es una propiedad de diseño comprobada
  en simulación.** No se ha medido en un laboratorio ni la ha evaluado un
  tercero.
- **Coincidir con los vectores de NIST es una comprobación de corrección hecha
  por Hercoss.** No es una certificación.
- **El segundo conjunto de instrucciones del procesador** (formatos de bytes,
  compresión, muestreo) está verificado solo en simulación; aún no ha corrido en
  la placa. El soporte de ML-DSA en el procesador es un diseño, no hardware.

## Propiedad intelectual

La idea que permite que una sola estructura oculte, compruebe y repare a la vez
está **en análisis de patente**. Su novedad es una candidata; la búsqueda de
estado de la técnica está pendiente. Esta página describe resultados y
propósito, nunca el mecanismo.

¿Le interesa el HERCOSS Exxo A1 o su nodo de seguridad?
[adrian@hercoss.com](mailto:adrian@hercoss.com) ·
[Invertir en Hercoss →](/es/invest/)
