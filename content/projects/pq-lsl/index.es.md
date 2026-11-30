---
title: "PQ_LSL: seguridad post-cuántica para el HERCOSS Exxo A1"
layout: article
weight: 9
estado: "En desarrollo · RTL verificado en simulación (30 nov 2026) · técnicas de implementación en análisis de patente"
hidecover: true
seotitle: "PQ_LSL: nodo de seguridad post-cuántica para hardware espacial, ML-KEM y ML-DSA — Hercoss"
summary: "Un chip que vuela diez años debe mantener sus claves en secreto cuando lleguen las computadoras cuánticas, mientras la radiación invierte sus bits y, en tierra, mientras alguien mide su alimentación. El nodo de seguridad del HERCOSS Exxo A1 enfrenta los tres problemas juntos: estándares post-cuánticos del NIST en su nivel de seguridad más alto, en una arquitectura de hardware donde una sola redundancia protege contra la radiación y contra el análisis de canales laterales. Cuatro carriles hacen el trabajo de seis."
datos:
  - "ML-KEM-1024 · ML-DSA-87 · SLH-DSA"
  - "AES-256-GCM · SHA-3"
  - "4 carriles en lugar de 6 rutas de datos"
  - "77,098 palabras de prueba, cada error de un carril reparado"
  - "Por ahora solo simulación"
  - "En análisis de patente"
---

{{< stats >}}
{{< stat "3 amenazas" "computadoras cuánticas, radiación en órbita, análisis de consumo y EM en tierra: una respuesta para las tres" >}}
{{< stat "4 vs 6" "rutas de datos para enmascaramiento contra canales laterales más corrección de radiación: cuatro carriles hacen el trabajo de seis" >}}
{{< stat "77,098" "palabras de prueba comparadas una por una contra un modelo de referencia, en simulación" >}}
{{< stat "34,679" "errores de un carril, todos localizados y reparados, incluidos valores empujados fuera de rango" >}}
{{< /stats >}}

{{< aviso "En análisis de patente" >}}
Varias técnicas de implementación del nodo de seguridad del A1 están en
análisis de patente y no se describen en esta página. Los diagramas muestran la
idea, nunca el mecanismo. Los detalles llegarán cuando ese análisis termine.
{{< /aviso >}}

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

{{< fig "pq-cost.es.svg" "Rutas de datos necesarias para enmascaramiento contra canales laterales más corrección de radiación. Conteo de diseño; el área y la frecuencia aún no se conocen." >}}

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

El núcleo se llama **PQ_LSL**. Al 30 de noviembre de 2026 existe como RTL y se
ha **verificado solo en simulación.**

{{< fig "pq-status.es.svg" "Cada parte de PQ_LSL y su estado al 30 de noviembre de 2026." >}}

- **El código de carriles está implementado para ambos módulos estándar,** 3329
  (ML-KEM) y 8380417 (ML-DSA).
- **Más de 77,000 palabras de prueba se compararon una por una contra un modelo
  de referencia** (77,098 en total). Cada error de un carril se localizó y se
  reparó, incluidas inversiones de bits que empujan un valor guardado fuera de
  rango.
- **Un polinomio completo de 256 coeficientes se revisa y se repara como un
  todo,** con el secreto intacto después.
- **Los errores en dos carriles a la vez se detectan y se reportan** en lugar
  de repararse mal.
- **Una perturbación en la lógica de control del verificador se supera por
  votación y se reporta.**
- La regresión pasa 6 de 6 pruebas; el caso más grande, q = 8380417, se simula
  en 33 segundos.

## Lo que aún no está hecho

HERCOSS reporta lo que se mide.

- **La resistencia al análisis de canales laterales es un objetivo de diseño**
  de PQ_LSL; no se ha demostrado ni medido.
- **El núcleo no se ha sintetizado,** así que su área y su frecuencia de reloj
  se desconocen.
- **No ha corrido en la placa TE0950.** La corrección de perturbaciones de un
  carril está mostrada en simulación, no en silicio ni en una prueba con haz.
- **Las operaciones completas de ML-KEM y ML-DSA aún no están implementadas;**
  el núcleo actual cubre el almacenamiento, la revisión y la reparación de los
  valores secretos.

## Lo que sigue

1. **Síntesis para la AMD Versal VE2302,** para obtener área y frecuencia.
2. **La transformada teórico-numérica dentro de cada carril,** y con ella la
   primera operación completa de ML-KEM.
3. **Una autoprueba en silicio TE0950:** inyectar fallos, verlos repararse,
   correr durante horas.
4. **Verificación formal de las afirmaciones de protección** sobre el netlist
   sintetizado.
5. **Integración en la red en chip del A1** ([NOC_512](/es/projects/noc-512/))
   como su nodo de seguridad, con los núcleos RV128IMAC como plano de control.

## Propiedad intelectual

Varias técnicas de implementación del nodo de seguridad del A1 están **en
análisis de patente** y no se describen en esta página. Los detalles llegarán
cuando ese análisis termine.

¿Le interesa el HERCOSS Exxo A1 o su nodo de seguridad?
[adrian@hercoss.com](mailto:adrian@hercoss.com) ·
[Invertir en Hercoss →](/es/invest/)
