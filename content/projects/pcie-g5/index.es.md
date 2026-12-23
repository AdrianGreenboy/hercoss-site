---
build:
  publishResources: false
title: "PCIE_G5: un controlador PCI Express Gen4/Gen5 completo, una hora con cero errores en silicio"
layout: article
weight: 8
estado: "24 dic 2026: todas las pruebas superadas en silicio, 0 errores, 0 retransmisiones · enlace activo sin tráfico: tres de cuatro etapas necesitan su reloj en menos del 1 % de los ciclos, dos nunca · 21 dic: conforme al estándar por defecto · 16 dic: capa de transacción completa, sueño del enlace hasta L1.2 · 1.5 billones de palabras en una hora, cero errores · 2.8 GB/s a 16 GT/s en cuatro carriles · Gen5 diseñada y simulada · COTS y tolerante a radiación"
hidecover: true
seotitle: "PCIE_G5: IP de controlador PCI Express Gen4/Gen5 europeo, COTS y tolerante a radiación — Hercoss"
summary: "Un controlador PCI Express Gen4/Gen5 completo, las tres capas propias de Hercoss: 1.5 billones de palabras en una hora en silicio con cero errores, cero retransmisiones y cero recuperaciones de enlace. PCIE_G5 es el núcleo PCI Express propio de Hercoss para el HERCOSS Exxo A1, escrito desde un archivo vacío, sin IP de terceros. En silicio a 16 GT/s en cuatro carriles mueve 2.8 GB/s de datos comprobados palabra por palabra, duerme hasta L1.2 cuando está ocioso (84 % del tiempo) y despierta en unos 21 µs, y su receptor universal acepta cualquier flujo de paquetes conforme con cero paquetes perdidos. Gen5 (32 GT/s) está diseñada y simulada. Variantes COTS y tolerante a radiación desde el mismo código, hechas para producción en serie."
datos:
  - "Controlador PCI Express completo: las tres capas propias"
  - "1.5 billones de palabras en una hora en silicio, 0 errores"
  - "Sueño del enlace hasta L1.2 en silicio: 84 % del tiempo ocioso"
  - "2.8 GB/s en silicio, cada palabra comprobada"
  - "Receptor universal: 0 paquetes perdidos en silicio"
  - "Enlace conforme al estándar en cada velocidad (20 dic)"
  - "Conforme al estándar por defecto, sin costo en rendimiento ni consumo (21 dic)"
  - "Cada capa es nuestra: ningún bloque de protocolo de terceros"
  - "En calma con el enlace: 3 de 4 etapas usan su reloj menos del 1 %, en silicio (24 dic)"
  - "295 corridas de regresión automáticas antes de cada versión"
  - "COTS y tolerante a radiación desde el mismo código"
---

{{< stats >}}
{{< stat "1.5 × 10¹²" "palabras (1.5 billones) movidas en una hora en silicio con cero errores, cero retransmisiones y cero recuperaciones de enlace (tasa de error de bit menor a 7.8 × 10⁻¹⁴)" >}}
{{< stat "84 %" "del tiempo ocioso en el estado de sueño más profundo del estándar (L1.2), en silicio; de vuelta a pleno funcionamiento en unos 21 µs" >}}
{{< stat "< 1 %" "de los ciclos de reloj necesitan tres de las cuatro etapas vigiladas con el enlace activo y sin tráfico, dos de ellas ninguno; medido en silicio (24 dic)" >}}
{{< stat "2.8 GB/s" "de datos de usuario en silicio a 16 GT/s en cuatro carriles, cada palabra escrita, releída y comprobada" >}}
{{< stat "1.28 µs" "desde que sale un paquete hasta que vuelve su acuse de recibo, a través de toda la pila y del enlace físico, en silicio" >}}
{{< stat "295" "corridas de regresión automáticas antes de cada versión, incluidos monitores independientes que vigilan cada frontera de paquete en el cable" >}}
{{< /stats >}}

## Nuevo, 24 de diciembre: un camino de recepción que se calma cuando el enlace se calma {#quiet}

**La última versión de PCIE_G5 superó todas las pruebas en silicio en nuestro
laboratorio con cero errores y cero retransmisiones,** a 16 GT/s en cuatro
carriles, moviendo **más de 2.8 GB/s** de datos verificados.

{{< fig "pcie-hero24.es.svg" "La última versión en silicio en nuestro laboratorio, con nuestro propio núcleo en ambos extremos del enlace." >}}

### Medido, no supuesto

El núcleo lleva ahora un **monitor de actividad integrado** que informa, etapa
por etapa, con qué frecuencia cada parte del camino de datos necesita de verdad
su reloj. Con el enlace activo pero sin tráfico, **tres de las cuatro etapas
vigiladas necesitan su reloj en menos del 1 % de los ciclos; dos de ellas,
nunca.**

{{< fig "pcie-quiet24.es.svg" "Necesidad de reloj de las cuatro etapas vigiladas con el enlace activo y sin tráfico, medida en silicio. Las etapas están ordenadas por necesidad de reloj, no por su lugar en el núcleo." >}}

En un chip, cada uno de esos ciclos ociosos es un reloj que se puede apagar,
**sin salir del estado activo del enlace y sin ninguna espera al despertar.** Es
el descanso entre dos paquetes, para el que los estados de sueño del estándar
son demasiado lentos.

### Un sueño profundo que despierta rápido

Cuando la pausa es más larga, el enlace duerme. Su estado de menor consumo se
mantiene el **84 % del tiempo** en el ciclo de despertares de la prueba y vuelve
a pleno funcionamiento en **unos 21 µs;** el sueño ligero despierta en
**1.3 µs.**

{{< fig "pcie-rest24.es.svg" "Tres formas de descansar: en calma con el enlace activo, prevista para el chip, y los dos estados de sueño del estándar, medidos en silicio." >}}

### Más margen de timing

Un rediseño de la lógica de control del receptor acortó su camino más largo en
**cerca de un tercio según nuestras estimaciones** y recuperó un margen cómodo
en el diseño completo. **El receptor ya no es lo que limita la velocidad del
reloj.**

{{< fig "pcie-path24.es.svg" "El camino de control más largo del receptor, antes y después del rediseño. Estimación de diseño." >}}

### Hecho según el estándar, y claro sobre lo que falta

El núcleo sigue las reglas de encuadre de la especificación **por defecto en cada
velocidad,** validado con **295 corridas de regresión automáticas** antes de cada
versión.

{{< fig "pcie-proof24.es.svg" "Qué está medido en silicio, qué es estimación de diseño y qué sigue siendo objetivo de diseño." >}}

Las cifras de consumo son estimaciones de diseño hasta medirlas en nuestro propio
chip. Interoperar con dispositivos de terceros es un objetivo de diseño; la
validación actual une dos instancias de nuestro propio núcleo.

## Nuevo, 21 de diciembre: conforme al estándar por defecto, cada paquete contado {#dec21}

**Cada capa de PCIE_G5 es diseño nuestro, escrito desde cero para la familia de
chips HERCOSS:** la capa física, el entrenamiento del enlace, la capa de enlace
de datos, la capa de transacción, la gestión de energía y las herramientas de
prueba que las rodean. Dentro no hay ningún bloque de protocolo de terceros.

{{< fig "pcie-hero21.es.svg" "PCIE_G5 en silicio en nuestro laboratorio, 21 de diciembre de 2026: cada capa es de Hercoss, y los resultados más recientes." >}}

**Validado en silicio en nuestro laboratorio** (4 carriles, 16 GT/s por carril,
cada palabra comprobada):

- **Cero errores:** **61.8 millones de paquetes enviados y 61.8 millones
  recibidos en orden,** sin perder nada y sin reenviar nada.
- **51.5 millones de paquetes por segundo** por la capa de enlace de datos.
- **1.28 µs** desde que sale un paquete hasta que vuelve su acuse de recibo, a
  través de toda la pila y del enlace físico.
- **2.8 GB/s** de tráfico sostenido de lectura y escritura totalmente
  comprobado con transferencias grandes; 1.66 GB/s con una mezcla de
  transferencias pequeñas.
- **Sueño profundo a demanda:** cerca del **84 % del tiempo ocioso en el estado
  de bajo consumo más profundo,** de vuelta a plena velocidad en unos 20 µs; el
  sueño ligero despierta en **1.25 µs.**
- **Conforme al estándar por defecto, sin costo en rendimiento ni consumo:** el
  mantenimiento del enlace ocurre solo entre paquetes, exactamente como exige
  la especificación, como necesitará un enlace con equipos
  más allá de nuestros propios chips.

{{< fig "pcie-rtt21.es.svg" "Un paquete sale y su acuse vuelve en 1.28 µs, en silicio; 61.8 millones de paquetes enviados y recibidos en orden, ninguno perdido, ninguno reenviado. Ilustración del resultado, no del método." >}}

**Diseñado para la fiabilidad:**

- **Reentrenamiento sin pérdidas:** cuando el enlace se reentrena o cambia de
  velocidad, el paquete en vuelo se completa primero, así que nada se corta y
  nada se reenvía. Validado en silicio a las velocidades altas y en simulación a
  las bajas.
- **Diferencias de reloj cuatro veces mayores de lo que permite el estándar**
  se toleran, incluso con los paquetes más largos que envía el núcleo
  (verificado en simulación).
- **292 comprobaciones automáticas** corren en cada versión, incluidos monitores
  independientes que vigilan cada frontera de paquete en el cable.

{{< fig "pcie-clock21.es.svg" "Arriba: tolerancia de reloj, cuatro veces el límite del estándar, verificada en simulación. Abajo: el modo conforme al estándar es el modo por defecto en silicio, con el mismo rendimiento y consumo." >}}

**Un núcleo, todas las velocidades:** de 2.5 a 32 GT/s y de 1 a 16 carriles con
un solo diseño, para una versión comercial y una versión tolerante a la
radiación (por diseño) del chip HERCOSS. Los resultados en silicio son por ahora
a 16 GT/s en cuatro carriles; las demás velocidades, incluida Gen5, están
verificadas en simulación.

## Nuevo, 20 de diciembre: un enlace que se comporta exactamente como espera el estándar {#dec20}

**PCIE_G5 pasa de un enlace que funciona a un enlace que se comporta
exactamente como espera el estándar PCI Express,** para hablar con nuestros
propios chips y con equipos de otros fabricantes.

{{< fig "pcie-conf20.es.svg" "Enlace conforme al estándar: las secuencias de mantenimiento y de compensación de reloj solo entre paquetes, nunca dentro de uno, vigiladas por un verificador independiente. Ilustración del resultado, no del método." >}}

- **Enlace conforme al estándar en cada velocidad.** Las secuencias de
  mantenimiento y de compensación de reloj se colocan ahora solo entre
  paquetes, nunca dentro de uno, tanto a las velocidades bajas como a las
  altas, como exige la especificación. Es lo que un dispositivo de otro
  fabricante espera ver en el cable.
- **Reentrenamiento sin pérdidas.** Cuando el enlace se reentrena, el paquete en
  curso se termina primero: **ningún paquete se corta y ninguno hay que
  reenviarlo.**
- **Una sola capa de enlace para cada velocidad.** La misma capa de enlace de
  datos lleva ahora tráfico a 2.5, 5, 8, 16 y 32 GT/s, de 1 a 16 carriles. Los
  resultados en silicio son a 16 GT/s en cuatro carriles; las demás velocidades
  corren en simulación.
- **Sin costo en velocidad ni en consumo.** El modo conforme al estándar corre
  con el mismo rendimiento y el mismo comportamiento de bajo consumo que antes.

{{< fig "pcie-retrain20.es.svg" "Reentrenamiento sin pérdidas: el paquete en curso se termina antes de que el enlace se reentrene, y luego el tráfico continúa." >}}

{{< fig "pcie-speeds20.es.svg" "Una sola capa de enlace de datos para cada velocidad PCI Express de 2.5 a 32 GT/s. Verde: validado en silicio en nuestro laboratorio; azul: verificado en simulación." >}}

**Validado en silicio en nuestro laboratorio (4 carriles):** cada palabra
transferida comprobada, **cero errores, cero paquetes reenviados;** cerca de
**2.8 GB/s** de tráfico sostenido de lectura y escritura totalmente comprobado
con transferencias grandes y cerca de 1.66 GB/s con transferencias pequeñas
mezcladas; gestión de energía del enlace con **84 % del tiempo ocioso en el
sueño más profundo** y despertar en unos 20 µs, con la negociación de tolerancia
de latencia funcionando de extremo a extremo. **Tanto el modo anterior como el
nuevo modo conforme al estándar pasan la suite completa de pruebas en el
chip.**

**Verificación:** **287 comprobaciones automáticas en simulación** pasan en cada
versión, incluido un nuevo verificador independiente que vigila cada frontera
de paquete en el cable y falla en cuanto una secuencia cae dentro de un
paquete.

**Siguiente:** el comportamiento conforme al estándar pasa a ser el modo por
defecto, el mismo reentrenamiento sin pérdidas a las velocidades bajas, y más
margen para transferencias largas desde dispositivos externos.

## Nuevo, 17 de diciembre: un controlador PCI Express completo que duerme y despierta en silicio {#dec16}

**PCIE_G5 es ahora un controlador PCI Express completo.** Las tres capas del
estándar (física, de enlace de datos y de transacción) son trabajo propio de
Hercoss, sin IP de terceros, para PCIe Gen4 (16 GT/s por carril) y Gen5 (32 GT/s
por carril), de 1 a 16 carriles, en una versión comercial y otra tolerante a
radiación. Está hecho para producción en serie, no como demostración de
laboratorio. Todos los resultados de abajo se obtuvieron con nuestros propios
métodos en nuestro laboratorio, en 4 carriles a 16 GT/s cada uno.

{{< fig "pcie-hero16.es.svg" "PCIE_G5 en silicio en nuestro laboratorio, 16 de diciembre de 2026: las tres capas del estándar, todas trabajo propio de Hercoss, y los resultados principales." >}}

### Una hora, cero errores

En una prueba de resistencia de una hora el enlace movió **1.5 billones de
palabras con cero errores** (tasa de error de bit menor a 7.8 × 10⁻¹⁴), **cero
retransmisiones y cero recuperaciones de enlace.** La capa de enlace de datos
llevó **51.5 millones de paquetes de enlace por segundo, todos entregados en
orden.** Los datos de usuario llegan a **2.8 GB/s** escritos y releídos con cada
palabra comprobada, y a 1.66 GB/s con transferencias pequeñas y grandes
mezcladas.

{{< fig "pcie-soak16.es.svg" "La prueba de resistencia de una hora en silicio, 4 carriles a 16 GT/s cada uno." >}}

### El enlace duerme solo y despierta cuando se necesita

El enlace ahora se duerme por sí solo cuando está ocioso y despierta cuando hace
falta, **hasta los estados de sueño más profundos del estándar (L1.1 y L1.2).**
El informe de tolerancia de latencia permite al host decidir cuánto puede dormir
el enlace. **En silicio, el enlace ocioso pasó el 84 % de su tiempo en el sueño
más profundo, despertó en 20 µs del sueño profundo y en 1.3 µs del ligero, y
atendió 32.4 millones de lecturas con la gestión de energía activa, todas
correctas.**

{{< fig "pcie-pm16.es.svg" "Gestión de energía del enlace en silicio: parte del tiempo ocioso en el sueño más profundo y los tiempos de despertar." >}}

### Un receptor universal

El núcleo acepta ahora **cualquier flujo de paquetes que pueda enviar un
dispositivo conforme al estándar:** paquetes en cualquier posición de la
palabra de datos, varios paquetes por palabra y paquetes cancelados. Así puede
comunicarse con equipos de otros fabricantes, no solo consigo mismo. **Pasó las
mismas pruebas en silicio con cero paquetes perdidos.**

{{< fig "pcie-rx16.es.svg" "El receptor universal acepta cada disposición de paquetes que permite el estándar. Ilustración del resultado, no del método." >}}

### También nuevo

- **Capa de transacción completa:** espacio de configuración con toda la lista
  de capacidades, requester y completer con tags, protección CRC de extremo a
  extremo, interrupciones (MSI), las reglas de orden del estándar y registros de
  configuración que se reparan solos tras una perturbación, algo importante en
  el espacio.
- **Hoy: el enlace de baja velocidad (2.5 y 5 GT/s).** Todo enlace PCIe arranca
  a la velocidad más baja y después la sube. La misma lógica de enlace sirve
  ahora para cada velocidad, de 1 a 16 carriles (etapa de simulación; silicio a
  continuación).
- **270 pruebas de verificación automáticas** en cada versión (287 desde el 20 de diciembre).

### Qué lo hace diferente

- **Un carril puede fallar en plena operación** en el modo tolerante a radiación
  sin perder un solo paquete y sin retransmisión.
- **Interior que se repara solo:** la contabilidad del control de flujo y los
  registros de configuración se comprueban y corrigen mientras funcionan.
- **Instrumentos integrados:** el controlador mide su propia latencia etapa por
  etapa y perfila su propio pipeline en tiempo real, así cada búfer se
  dimensiona con mediciones, no con suposiciones, lo que ahorra área de silicio
  y energía.
- **Bajo consumo como objetivo en cada paso,** no como algo de último momento.

{{< fig "pcie-status16.es.svg" "Estado honesto: qué corre en silicio, qué está verificado en simulación y qué viene después." >}}

**Estado honesto.** Validado en silicio hasta 16 GT/s por carril, el límite de
nuestra plataforma de pruebas actual. La ruta de 32 GT/s (Gen5) está diseñada y
simulada. Siguiente: el enlace de baja velocidad en silicio con el cambio
automático de velocidad, luego pruebas contra equipos de otros fabricantes, los
estados de enlace y modos de prueba restantes del estándar, y la versión
tolerante a radiación.

## Nuevo, 9 de diciembre: paquetes pequeños +47 %, 253 mil millones de palabras, cero erróneas

**Trece días después de la primera línea de código, PCIE_G5 corre en silicio a
16 GT/s en cuatro carriles y mueve 2802.2 MB/s de datos escritos, leídos y
comprobados palabra por palabra.** En dos días el caso difícil, una mezcla de
estrés de paquetes pequeños, pasó **de 1147.6 a 1689.1 MB/s (+47 %)**, y la
corrida limpia más larga hasta ahora comprobó **253 mil millones de palabras sin
una sola errónea.** Diseñado para PCI Express Gen4 y Gen5; las pruebas de
cumplimiento están planeadas.

{{< fig "pcie-prog10.es.svg" "Rendimiento en silicio del 4 al 9 de diciembre de 2026: las cargas de 512 bytes llegan a 2802.2 MB/s, la mezcla de paquetes pequeños a 1689.1 MB/s. Cada palabra escrita, leída y comprobada." >}}

| Fecha | Qué cambió | Cargas de 512 bytes | Mezcla de paquetes pequeños |
|---|---|---|---|
| 4 dic | Primera función PCIe completa | – | 656.6 |
| 6 dic | Lado de recepción rediseñado tras el perfilado | – | 918.9 |
| 6 dic | Ruta de escritura más rápida en el completer | – | 969.8 |
| 7 dic | Cargas de 512 bytes | 2037.5 | 1057.5 |
| 7 dic | Variante COTS, cuatro carriles de datos | 2295.4 | 1151.1 |
| 8 dic | Buffers en su tamaño medido | 2782.6 | 1147.6 |
| 8 dic | Paquetes seguidos en el lado de recepción | 2773.6 | 1264.2 |
| 9 dic | **Buffers dimensionados para paquetes pequeños; cuenta de créditos corregida** | **2802.2** | **1689.1** |

- **Cargas grandes: de 656.6 a 2802.2 MB/s, un factor de 4.3 en cinco días.**
- **Paquetes pequeños: +47 % en dos días;** un factor de 2.6 desde la primera
  función completa.
- **Ningún paquete espera créditos de control de flujo** en la variante COTS,
  en ninguno de los dos tráficos. La mezcla pequeña son escrituras de 4 a 128
  bytes, leídas en grupos; el tráfico de 512 bytes es lo que produce un motor
  DMA.

### Un núcleo, dos variantes

{{< fig "pcie-variants.es.svg" "Un núcleo, dos variantes desde el mismo código: tolerante a radiación y COTS, ambas medidas en silicio el 9 de diciembre de 2026." >}}

| | Tolerante a radiación | COTS |
|---|---|---|
| Carriles que llevan datos | 3 de 4 | **4 de 4** |
| Cuarto carril | Paridad: reconstruye al instante un carril malo, nada se reenvía | Datos |
| Rendimiento, cargas de 512 bytes | **2145.0 MB/s** | **2802.2 MB/s** |
| Rendimiento, mezcla de paquetes pequeños | 1461.1 MB/s (+38 %) | **1689.1 MB/s** |

- **Tolerante a radiación:** cuando un carril se daña (una perturbación en el
  espacio, un conector marginal), sus datos se reconstruyen al instante con los
  otros carriles. **El enlace no se detiene y nada se reenvía.** El 9 de diciembre sus buffers se dimensionaron con la misma medición:
  **+23 % con paquetes pequeños y +6 % con cargas grandes en un solo paso, sin
  más bloques de memoria.** Dando un carril de cada cuatro a la paridad, aún
  mueve **el 77 % (cargas grandes) y el 87 % (paquetes pequeños)** de lo que
  mueve la variante COTS, y ningún paquete espera créditos en ninguna de las dos.
- **COTS:** los cuatro carriles llevan datos, **un tercio más de espacio para
  la carga útil.**
- **Por qué importa:** un solo diseño sirve a un mercado comercial y a uno
  espacial. **Una palabra en la compilación elige la variante; la verificación,
  el software y los resultados de prueba se comparten.**

### Lo nuevo de esta semana

- **Paquetes seguidos.** El lado de recepción entrega el siguiente paquete en
  el mismo ciclo de reloj después de la última palabra del anterior, y el
  completer toma los datos de escritura sin pausa entre paquetes. Paquetes
  pequeños: de 1147.6 a 1264.2 MB/s, probado con una corrida de diez minutos
  con 190,600 millones de palabras y ninguna errónea.
- **Buffers dimensionados para paquetes pequeños.** El barrido de buffers en
  silicio se repitió con paquetes pequeños: un buffer tenía la mitad de lo que
  ese tráfico necesita. Dimensionarlo según la medición dio **+34 % al
  instante**, y los bloques de memoria no crecieron.
- **Actualizaciones de control de flujo según la necesidad.** El receptor avisa
  antes al emisor cuando está cerca de quedarse sin créditos, y calla en otro
  caso: **+13 % con buffers muy pequeños**, y ni una actualización más en el
  enlace cuando los buffers son grandes. Con los buffers del producto no cambia
  nada; su valor está en configuraciones pequeñas de poca área.
- **El núcleo mide qué tan llenos van sus propios ciclos de reloj.** Esa medición detuvo un gran rediseño, ver abajo.

### Un fallo encontrado en revisión, antes de que lo viera un cliente

Cuando la carga útil pasó de 128 a 512 bytes, un valor de la cuenta de créditos
se quedó atrás. **Con cierta mezcla de longitudes de paquete el núcleo podría
haber enviado más de lo que el otro extremo había ofrecido.** Nuestro propio
tráfico nunca dio con esa mezcla, así que la placa nunca lo mostró; un
dispositivo de otro fabricante sí podría.

Se encontró en una revisión de código, **se reprodujo en un banco de prueba**
(1,493 paquetes más allá de lo ofrecido), se corrigió y la corrección se midió
en silicio: **velocidad completa, y 0 paquetes más allá de lo ofrecido en
214,569 auditorías de créditos.** Arreglamos lo que las pruebas aún no ven, y
luego hacemos que las pruebas lo vean.

### Una medición que ahorró semanas

{{< fig "pcie-fill10.es.svg" "Qué tan llenos van los ciclos de reloj que envía el núcleo, medido en silicio. La medición mostró que un rediseño planeado no valía la pena." >}}

El núcleo ahora cuenta las palabras de cada paquete frente a los ciclos de
reloj que las llevaron: **79.8 % llenos con paquetes pequeños y 89.1 % con
cargas grandes** en la variante COTS, 86.6 % y 98.2 % en la tolerante a
radiación. El siguiente paso planeado, varios paquetes por ciclo de reloj,
habría exigido reconstruir toda la ruta de datos por 9 a 13 puntos de un enlace
que no va lleno. **La medición lo detuvo.** El tiempo de ingeniería va donde una
medición dice que rinde.

## Hecho como un núcleo de producción

Cada función de abajo sale solo después de la misma puerta: **regresión
completa, timing a 250 MHz, compilación, autoprueba y medición en la placa.**


- **Buffers dimensionados en silicio, no en papel.** Un barrido en la placa
  midió el rendimiento en cada tamaño de buffer de recepción y encontró el
  punto de quiebre. **El producto lleva exactamente esa memoria y nada más,** y
  aun así queda a menos de 1.5 % de una versión con todos los buffers al
  máximo (2782.6 frente a 2824.9 MB/s). La memoria es área de silicio y
  energía de fuga.
- **Cargas grandes de extremo a extremo.** Max_Payload_Size de **512 bytes**
  (antes 128) y respuestas de lectura de hasta 512 bytes (antes 64). Un paquete
  de 512 bytes llena **del 84 al 93 % de sus ciclos de reloj con datos**,
  frente a cerca del 45 % antes. Este solo cambio **duplicó el rendimiento**
  (de 969.8 a 2037.5 MB/s).
- **Nuestros bancos buscan violaciones de reglas, no solo datos erróneos.** Un
  monitor nuevo revisa las reglas de orden de PCI Express. Encontró que el
  núcleo podía romper una de ellas bajo presión de créditos (76 y 28 casos en
  dos corridas), **antes de que llegara nunca a un cliente.** Tras la
  corrección: cero.
- **Bajo consumo como regla de diseño.** Las rutas de datos anchas se quedan
  quietas cuando no llevan nada, listas para el clock gating de un flujo de
  chip; el almacenamiento protegido de la configuración solo se reescribe
  cuando algo cambió. **Cada compilación registra un informe de potencia,** y
  una versión ligera quita del producto la lógica de medición. Estimación de
  la herramienta: **cerca de un cuarto de watt en una FPGA** para el núcleo con
  su lógica de prueba; todavía no hay una cifra de chip.
- **237 corridas de simulación en la regresión, todas pasan,** entre ellas el
  diseño completo de la placa en ambas variantes. **Pruebas de mutación:** se
  mete un error a propósito en el diseño y los bancos deben atraparlo, en cada
  función nueva.

## Por qué construimos el nuestro

**PCIe es la forma en que un chip habla con almacenamiento, aceleradores,
tarjetas de red y otros procesadores.** Un puerto Gen5 x16 lleva unos **504 Gb/s
de carga útil en cada sentido.**

- **Sin licencia por chip.** Cada Exxo A1 lleva tres de estos puertos sin
  volver a pagarlos.
- **Control total de la variante tolerante a radiación.** Un controlador
  comprado es una caja negra; el nuestro se puede endurecer donde el espacio lo
  pide.
- **Una fuente europea** para un bloque que normalmente se compra a un puñado
  de proveedores de IP.
- **El ritmo es en sí una prueba:** ocho días de la primera línea a una función
  PCIe completa en silicio, con cada paso medido en la placa.

## Qué es

**PCIE_G5 es el núcleo controlador PCI Express propio de Hercoss** para el FPGA
SoC [HERCOSS Exxo A1](/es/projects/hercoss-exxo-a1/), escrito desde cero en
VHDL-2008. Un solo núcleo cubre **las cinco velocidades, de 2.5 GT/s (Gen1) a
32 GT/s (Gen5), de 1 a 16 carriles**, y se construye en dos versiones a partir
del mismo código: una comercial (COTS) y otra tolerante a radiación para
el espacio. El plan del Exxo A1 tiene **tres puertos PCIe Gen5 x16.**

El desarrollo empezó el 27 de noviembre de 2026. **El primer día la capa física
corrió una hora sin errores en transceptores reales. Al quinto día la capa de
enlace de datos estaba completa en silicio. Al octavo día toda la pila corrió
en la placa como una función PCI Express que funciona. El día diez ya había perfilado su propio pipeline en silicio, y el
rendimiento subió un 40 %.** La subida de 2.5 GT/s a
32 GT/s, con negociación de velocidad y ecualización, está demostrada en
simulación.

{{< fig "pcie-a1.es.svg" "Dónde va PCIE_G5 en el HERCOSS Exxo A1: tres puertos Gen5 x16 entre la red de 512 bits del chip y el mundo exterior. Plan." >}}

## De un archivo vacío a 2.8 GB/s en trece días

{{< fig "pcie-timeline.es.svg" "Cada paso medido en la placa, de la capa física el 27 de noviembre a una función PCI Express que funciona el 4 de diciembre, perfilada y rediseñada el 6 de diciembre." >}}

Cada paso de esta línea de tiempo se **midió en silicio real,** en la misma
placa, antes de empezar el siguiente: **27 nov** capa física → **1 dic** capa de
enlace de datos → **2 dic** control de flujo → **3 dic** capa de transacciones →
**4 dic** función PCIe completa → **6 dic** perfilado y rediseñado,
918.9 MB/s → **7–8 dic** cargas de 512 bytes, dos variantes, buffers medidos en silicio, **2782.6 MB/s.**

## Un chip que se mide a sí mismo

{{< fig "pcie-profile.es.svg" "El método de ingeniería, en silicio: encontrar el límite real, medir lo que no ayuda, quitar el límite y volver a medir. Cifras del diseño de prueba." >}}

1. **Un núcleo PCIe que se mide a sí mismo.** El diseño de prueba tiene un
   perfilador integrado para el pipeline de transacciones. En cada entrega
   entre los bloques del pipeline cuenta, en silicio, cuántas veces los datos
   avanzaron, esperaron o no llegaron, y mide cuánto tarda una lectura. **Corre
   a toda velocidad mientras cada palabra de datos se sigue comprobando.** Los
   límites del diseño se miden en el chip, no se adivinan en simulación: **el
   primer perfil desmintió dos suposiciones razonables, que más buffer y un
   completer más rápido ayudarían, y señaló el límite real.** *En silicio,
   5 de diciembre de 2026.*
2. **Lado de recepción rediseñado a partir de la medición: +40 %.** El lado de
   recepción ahora atiende las peticiones y las respuestas del lado del
   dispositivo en paralelo, respetando todas las reglas de orden de PCI
   Express. *En silicio, misma placa, misma prueba:* **el rendimiento subió de
   656.6 a 918.9 MB/s; el tiempo promedio de lectura bajó un 41 % (de 566 a 336
   ciclos de reloj); en diez minutos se comprobaron 137.9 mil millones de
   palabras con 0 erróneas.** *6 de diciembre de 2026.*
3. **Área de silicio decidida por medición.** Se duplicó cada buffer de la capa
   de transacciones y se midió el rendimiento en silicio buffer por buffer:
   **38 puntos de medición, cada palabra comprobada. Duplicar no aportó nada
   (639 contra 656.6 MB/s), así que se quedan los buffers pequeños.** La decisión
   ahorra memoria de bloque en el chip, y con ello área y energía. La misma
   medición muestra el único buffer que quizá aún valga la pena agrandar, y eso
   es lo próximo que se mide. *En silicio, 5 de diciembre de 2026.*

**Duplicamos cada buffer, lo medimos en silicio, vimos que no aportaba nada y lo
quitamos. El área se decide con datos.**

## Hecho para las perturbaciones

En el espacio, una partícula puede voltear un bit en cualquier sitio: en la
línea, en un buffer, en un contador, en un registro de configuración. Un
dispositivo PCIe estándar cubre bien la línea. Para lo demás depende de que el
software note un timeout o un dispositivo desaparecido y lo reinicie, lo que
toma de milisegundos a segundos. **PCIE_G5 está diseñado para que cada una de
estas perturbaciones se repare o se contenga dentro del núcleo, normalmente en
unos pocos ciclos, y el enlace siga funcionando.**

{{< fig "pcie-survive.es.svg" "Seis funciones de fiabilidad, cada una con su resultado en silicio." >}}

4. **Configuración que se cura sola.** Todo lo que el software escribe en la
   configuración del dispositivo, su dirección en el bus, sus bits de comando,
   sus ajustes de interrupción y su estado de error, está protegido y se revisa
   continuamente. **Un bit volteado se corrige en el siguiente ciclo y nunca se
   ve desde fuera.** Con dos bits volteados el dispositivo no responde en una
   dirección equivocada: pasa a un estado seguro que el software reconoce.
   *En silicio: 2 de 2 perturbaciones simples inyectadas curadas; una doble llevó
   al dispositivo a su estado seguro.*
5. **Un dispositivo que se configura de nuevo sin reiniciar.** Cuando la
   configuración no se pudo curar, el host de prueba vio "unsupported request",
   dejó terminar las peticiones en curso, volvió a enumerar el dispositivo y
   retomó el tráfico. *En silicio: el tráfico volvió con 0 palabras erróneas
   (52.4 millones de palabras comprobadas después del evento en una corrida).*
   Es lo que debería hacer un driver bien escrito; **Hercoss hace segura la parte
   del dispositivo: nunca se encuentra en una dirección equivocada.**
6. **Un completer que responde por una aplicación colgada.** Normalmente, una
   lectura que la aplicación detrás del puerto nunca responde se convierte en un
   timeout en el otro extremo tras decenas de milisegundos, y después en un
   asunto del software. **PCIE_G5 la responde él mismo con un error limpio tras
   un tiempo fijo y descarta los datos tardíos.** *En silicio: exactamente una
   completion de error enviada y vista por cada bloqueo inyectado.*
7. **Poison en lugar de silencio.** Cuando la memoria del propio dispositivo
   detecta un byte malo al responder una lectura, la respuesta se envía marcada
   como "envenenada", para que el receptor sepa que los datos son malos. **Nunca
   se entregan datos erróneos como buenos.** *En silicio: 1 error de memoria
   inyectado, 1 respuesta envenenada, enviada y reconocida.*
8. **Contadores de control de flujo que se reparan solos.** Los contadores se
   revisan entre sí con el enlace en marcha, y ahora la revisión también los
   repara. *En silicio, con la peor perturbación posible en un contador:* **con
   la reparación, una revisión falló, se hizo una reparación y el tráfico
   siguió; sin ella, esa clase de tráfico se detuvo para siempre y nada en el
   estándar lo reportó.** En 600 segundos de tráfico completo pasaron 214,575
   revisiones.
9. **Completions que nunca esperan.** Antes de enviar una petición de lectura,
   el requester se asegura de que la respuesta tendrá sitio, así que las
   respuestas nunca tienen que esperar permiso del otro extremo y nunca pueden
   quedarse sin sitio. *En silicio:* **los ciclos en que las respuestas
   esperaban créditos bajaron de 219 millones a 43,092 en la misma prueba.** El
   rendimiento subió, y en diez minutos ni una respuesta se perdió, se descartó
   ni llegó tarde.

Cada función de fiabilidad también se comprobó al revés: **las pruebas se
corrieron contra una copia rota a propósito de la función y tenían que fallar.**
Y **un bloqueo mutuo encontrado en simulación nunca llegó al silicio.**

## Diez minutos, 253,300 millones de palabras, cero erróneas

{{< fig "pcie-soak10.es.svg" "La corrida de diez minutos de la variante COTS en silicio, 9 de diciembre de 2026: 253,300 millones de palabras, ninguna errónea." >}}

**Corrida de diez minutos, variante COTS, mezcla de paquetes pequeños, 9 de
diciembre de 2026. Todas las cifras en silicio:**

- **253,316,197,948 palabras escritas, leídas y comprobadas: 0 erróneas.**
- **967,269 interrupciones de ida y vuelta, 0 erróneas;** 0 reenvíos, 0
  recuperaciones del enlace, 0 errores en los cuatro carriles.
- **214,569 auditorías de créditos superadas, 0 fallidas.**
- **Tasa de error de bit por debajo de 7.8 × 10⁻¹⁴** (95 % de confianza).
- Las corridas limpias crecen con la velocidad: 137,900 → 172,700 → 190,600 →
  **253,300 millones de palabras** en diez minutos, nunca una errónea.

{{< fig "pcie-enum.es.svg" "En silicio: un host de prueba dentro de la FPGA encuentra, configura y usa la función PCIE_G5 por el enlace x4 real, como lo haría el driver de un computador." >}}

Placa: prototipo FPGA de nuestro laboratorio. Cuatro carriles a
16.0000 Gb/s, con los transceptores en loopback interno, así que el núcleo habla
consigo mismo. Un host de prueba dentro de la FPGA hace lo que hace el driver de
un computador: **encuentra el dispositivo, mide y coloca su ventana de memoria,
recorre la lista de capacidades, compara la velocidad y el ancho reportados (x4,
16 GT/s) con el enlace real, programa la interrupción MSI y luego escribe y lee
la memoria del dispositivo sin parar, comprobando cada palabra.**

{{< fig "pcie-soak9.es.svg" "Antes: la prueba de diez minutos de la variante tolerante a radiación en silicio, 8 de diciembre de 2026." >}}

**Antes, variante tolerante a radiación, 8 de diciembre de 2026. Todas las
cifras en silicio:**

- **158,717,181,066 palabras escritas, leídas y comprobadas: 0 erróneas.**
- **606,049 interrupciones de ida y vuelta, 0 erróneas.**
- **0 reenvíos:** nada tuvo que mandarse otra vez.
- **Tasa de error de bit por debajo de 7.8 × 10⁻¹⁴** (95 % de confianza).

Versiones anteriores de la misma prueba: 98.5 mil millones de palabras el 4 de
diciembre y 137.9 mil millones el 6 de diciembre, también con 0 erróneas. La variante COTS
superó luego esa cifra, ver arriba.

**Autoprueba de la placa, 35 pasos con fallos inyectados:** las perturbaciones
en el espacio de configuración se curan, las peticiones envenenadas y
rechazadas se responden como pide el estándar, y una perturbación doble se
recupera enumerando la función de nuevo.

## Silicio anterior y las innovaciones de la capa física

Todo esto sigue valiendo con el código actual.

- **Capa física, 27 y 30 de noviembre:** dos corridas de una hora, unos 390 mil
  millones de palabras cada una, cero errores, tasa de error de bit menor a
  1.3 × 10⁻¹⁴.
- **Capa de enlace de datos:** 170,227,843,570 paquetes en una hora, ninguno
  perdido, repetido ni fuera de orden.
- **Control de flujo:** 41,770,552,938 paquetes en una hora.
- **Capa de transacciones con cabeceras reales, 3 de diciembre:**
  9,267,403,958 paquetes en 600 s, todos en orden. Con el checksum de extremo a
  extremo: 9,232,883,646 paquetes, ninguno erróneo. Un paquete dañado a
  propósito: exactamente 1 señalado.

### Qué es nuevo en las capas física y de enlace de datos

10. **Cero palabras perdidas ante la perturbación de un carril.** Entre dos
    puertos PCIE_G5 el enlace puede dedicar la capacidad de un carril a
    redundancia. El daño en un carril se repara entonces en el receptor: no se
    reenvía nada y el enlace no se reentrena. *En silicio, 21 corridas de cada
    una: una perturbación del descrambler que de otro modo daña unas 600
    palabras, 0 palabras malas y 0 perdidas; un bit volteado, 0 malas y 0
    perdidas.* El costo, también medido: la carga útil con cuatro carriles baja de
    55.4 a 41.5 Gb/s. Es un modo de Hercoss entre puertos Hercoss, fuera del
    estándar.
11. **Dos capas de protección, medidas una contra otra.** La retransmisión del
    estándar funciona en silicio. Con la reparación de Hercoss debajo, las mismas
    fallas no causan ninguna retransmisión.
12. **Un carril que se repara solo.** Dos tipos de perturbación del receptor que
    normalmente obligan a reentrenar todo el enlace los repara el propio carril.
    *En silicio: unos 4 y 7 µs de interrupción solo en ese carril, y el enlace
    nunca salió del modo de datos.*
13. **Un enlace que sobrevive a un carril muerto.** Uno de cuatro carriles
    apagado con tráfico: el enlace volvió en dos carriles a los 25 ms sin
    reiniciar el entrenamiento. *En silicio.*
14. **Un solo reloj de 2.5 a 32 GT/s; una ecualización que se adapta a
    cualquier transceptor; carriles que se vuelven a alinear solos.** *En
    simulación.*
15. **COTS y tolerante a radiación desde el mismo código.** Las funciones
    de endurecimiento son interruptores en el mismo código, no un segundo
    diseño.

*Planeado, aún sin escribir:* retirar un carril dañado sin ninguna
interrupción, monitoreo de salud por carril, y lecturas que el núcleo repite
solo cuando se pierde una respuesta.

{{< fig "pcie-upset.es.svg" "La intención, lado a lado. Izquierda: un enlace estándar se detiene en todos los carriles. Derecha: PCIE_G5 repara en el lugar el carril golpeado mientras los demás siguen, como se midió en silicio. Concepto, no a escala." >}}

### Primer silicio, 27 de noviembre: una hora, cero errores

El 27 de noviembre de 2026, el mismo día en que empezó el desarrollo, PCIE_G5
corrió en un prototipo FPGA de nuestro laboratorio: **cuatro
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
- **Repetido el 30 de noviembre con el código actual:** una segunda corrida de
  una hora, 389,812,477,510 palabras, cero errores, cero recuperaciones.

#### Después lo golpeamos a propósito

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

### 30 de noviembre: misma placa, mismas pruebas, tres días después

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

{{< fig "pcie-t16.es.svg" "La capa física completa con entrenamiento y ecualización a 16 carriles en la FPGA, fuera de contexto." >}}

La capa física completa, con entrenamiento del enlace y ecualización, ahora
**cierra timing en FPGA con 16 carriles a 250 MHz sin ninguna ruta fallida.**
En esta arquitectura Gen5
necesita unos 246 MHz. La primera corrida de 16 carriles llegó a 181 MHz con
13,456 rutas fallidas; **tres rondas de trabajo el 29 y 30 de noviembre la
llevaron a cero.**

### De 2.5 a 32 GT/s, en simulación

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

| Elemento | Estado al 24 de diciembre de 2026 |
|---|---|
| Velocidad de línea | **16 GT/s (Gen4) en 4 carriles, en silicio** |
| Capas física, de enlace de datos y de transacción | **En silicio** |
| Requester y completer, espacio de configuración, MSI | **En silicio** |
| Gestión de energía del enlace hasta L1.1 / L1.2 | **En silicio:** 84 % del tiempo ocioso en L1.2, despertar en unos 21 µs (profundo) y 1.3 µs (ligero) |
| Necesidad de reloj con el enlace activo y sin tráfico | **Medido en silicio:** menos del 1 % de los ciclos en tres de cuatro etapas vigiladas, cero en dos de ellas; apagar esos relojes llega con el chip |
| Lógica de control del receptor | Camino más largo cerca de un tercio más corto (estimación); margen de timing cómodo recuperado en el diseño completo |
| Dispositivos de terceros | Objetivo de diseño: la validación actual une dos instancias de nuestro propio núcleo |
| Receptor universal (cualquier flujo conforme) | **En silicio:** 0 paquetes perdidos |
| Enlace conforme al estándar | **En silicio, ahora por defecto:** mismo rendimiento y consumo |
| Reentrenamiento sin pérdidas y cambio de velocidad | **En silicio** a las velocidades altas; simulación a las bajas |
| Paquetes por la capa de enlace de datos | **En silicio:** 61.8 millones enviados y recibidos en orden, 0 perdidos, 0 reenviados; 51.5 millones por segundo; 1.28 µs ida y vuelta |
| Diferencia de reloj entre ambos extremos | Cuatro veces lo que permite el estándar, con los paquetes más largos: simulación |
| Una capa de enlace para 2.5 a 32 GT/s, 1 a 16 carriles | Silicio a 16 GT/s × 4; otras velocidades en simulación |
| Enlace de baja velocidad 2.5 / 5 GT/s, 1 a 16 carriles | Simulación |
| Max_Payload_Size | 512 bytes |
| Variante COTS, cargas de 512 bytes | **En silicio: 2802.2 MB/s** |
| Variante COTS, mezcla de paquetes pequeños | **En silicio: 1689.1 MB/s** |
| Variante tolerante a radiación, cargas de 512 bytes | **En silicio: 2145.0 MB/s** |
| Variante tolerante a radiación, mezcla pequeña | **En silicio: 1461.1 MB/s** |
| Corrida limpia más larga | **3,600 s, 1.5 billones de palabras, 0 errores,** 0 retransmisiones, 0 recuperaciones de enlace |
| Regresión | **295 corridas de regresión automáticas** antes de cada versión, con monitores independientes de fronteras de paquete |
| Timing | Cada bloque cierra a 250 MHz por sí solo |
| Consumo | Cerca de un cuarto de vatio en una FPGA (estimación de la herramienta) |
| Gen5 (32 GT/s) | Diseñado para ello, aún no en silicio |
| Pruebas de cumplimiento | Planeadas |

**Ritmo de ingeniería:** trece días de un archivo vacío a 2.8 GB/s en silicio;
seis versiones en los últimos dos días. Una versión no pasó: era correcta pero
2 % más lenta. La causa se encontró el mismo día con la propia medición de la
placa, y la versión siguiente recuperó la velocidad.
Cada versión de la tabla de rendimiento pasó por los mismos pasos: regresión
completa, timing a 250 MHz, compilación, autoprueba y medición en la placa.

## Timing

{{< fig "pcie-timing.es.svg" "Timing de la capa física en la FPGA, fuera de contexto. En esta arquitectura Gen5 necesita unos 246 MHz y Gen4 unos 123 MHz." >}}

En la FPGA; **Gen5 necesita unos 246 MHz en esta
arquitectura.**

- **Capa física:** 4 carriles a 265 MHz, **16 carriles a 250 MHz.**
- **Capa de enlace de datos:** 4 carriles a 261 MHz, **16 carriles a 255 MHz.**
- **Capa de transacciones,** envío y recepción con checksum de extremo a
  extremo: ambas por encima de 250 MHz.
- **Requester con su reserva de respuestas:** 250.5 MHz.
- **Lado de recepción después del rediseño,** con checksum de extremo a extremo
  y los buffers del producto: **250.9 MHz.**

## Límites, con honestidad

- **Las mediciones son en un prototipo FPGA, con nuestro propio núcleo en ambos
  extremos del enlace.** Interoperar con dispositivos de terceros es un objetivo
  de diseño; el núcleo aún no se ha conectado a un dispositivo de otro
  fabricante.
- **No se afirma cumplimiento de PCI Express;** diseñado para PCI Express Gen4 y
  Gen5, las pruebas de cumplimiento están planeadas.
- **La velocidad Gen5 (32 GT/s) está diseñada y aún no se ha mostrado en
  silicio.**
- **El reentrenamiento sin pérdidas a las velocidades bajas y la tolerancia de reloj cuádruple están verificados en simulación,** todavía no en silicio.
- **La variante tolerante a radiación lo es por diseño** (paridad de carril,
  corrección de errores, configuración que se cura sola); **no se ha probado
  bajo radiación.**
- **Las cifras de consumo son estimaciones de diseño** hasta medirlas en nuestro
  propio chip. La actividad de reloj del 24 de diciembre está medida, pero no es
  una cifra de consumo.
- **La corrida limpia más larga dura una hora.** Faltan corridas de días; las
  corridas anteriores de diez minutos siguen en esta página.
- En estas mediciones **el enlace está ocupado el 66 % (paquetes pequeños) y el
  83 % (cargas grandes) de sus ciclos de reloj;** el resto es el propio tráfico
  de prueba, no el enlace.

## Hoja de ruta

1. **Hecho, 27–30 nov 2026:** capa física en silicio, completa en simulación
   (las cinco velocidades), timing cerrado a 16 carriles.
2. **Hecho, 30 nov – 2 dic 2026:** capa de enlace de datos en silicio:
   reparación de un carril, retransmisión, control de flujo, revisión de
   contadores.
3. **Hecho, 2–4 dic 2026:** capa de transacciones en silicio, una función PCIe
   que funciona.
4. **Hecho, 5–6 dic 2026:** el pipeline perfilado en silicio, la recepción
   rediseñada: +40 %.
5. **Hecho, 6–8 dic 2026:** cargas de 512 bytes, dos variantes desde un solo
   código, buffers dimensionados en silicio: **2782.6 MB/s.**
6. **Hecho, 8–9 dic 2026:** paquetes seguidos, buffers para paquetes
   pequeños, cuenta de créditos corregida: **paquetes pequeños +47 %, 253,300
   millones de palabras comprobadas, cero erróneas.**
7. **Hecho, 9 dic 2026:** la variante tolerante a radiación con buffers
   dimensionados por medición, como los tiene la variante COTS: **2145.0 y
   1461.1 MB/s.**
8. **Hecho, 10–16 dic 2026:** capa de transacción completa, gestión de energía
   del enlace hasta L1.2 en silicio (84 % del tiempo ocioso dormido), receptor
   universal en silicio, **una hora con 1.5 billones de palabras y cero
   errores.**
9. **Hecho, 17–21 dic 2026:** una capa de enlace de datos para cada velocidad, reentrenamiento sin pérdidas, y el comportamiento conforme al estándar como modo por defecto en silicio sin costo en rendimiento ni consumo.
10. **Hecho en simulación, 21 dic 2026:** reentrenamiento sin pérdidas a las velocidades bajas, y diferencias de reloj de cuatro veces el límite del estándar toleradas con los paquetes más largos.
11. **Hecho, 24 dic 2026:** monitor de actividad integrado en silicio, y un receptor que ya no limita la velocidad del reloj.
12. **El enlace de baja velocidad en silicio con el cambio automático de velocidad.**
13. **Interoperación con equipos de otros fabricantes.**
14. **Los estados de enlace y modos de prueba restantes del estándar.**
15. **La versión tolerante a radiación de las funciones nuevas.**
16. **Gen5 (32 GT/s) en silicio.**
17. **Interfaz AXI4 con el resto del
    [HERCOSS Exxo A1](/es/projects/hercoss-exxo-a1/).**
18. **Pruebas de cumplimiento.**

## Parte de la familia IP de Hercoss

PCIE_G5 se une a los [núcleos IP de Hercoss](/es/projects/ip-core-family/) que
forman el Exxo A1: el procesador [RV128IMAC](/es/projects/rv128imac/), la red en
chip que se repara sola [NOC_512](/es/projects/noc-512/), el núcleo
[Ethernet de 1.6 Tb/s](/es/projects/eth-1t6/), el controlador de memoria que se
repara solo [DDRC_72](/es/projects/ddrc-72/) y el núcleo de seguridad
post-cuántica [PQ_LSL](/es/projects/pq-lsl/). La misma idea los une a todos:
**un chip para el espacio que sigue funcionando cuando lo golpea una
partícula**, diseñado en Europa, en casa.

¿Le interesa el HERCOSS Exxo A1 o PCIE_G5?
[adrian@hercoss.com](mailto:adrian@hercoss.com) ·
[Invertir en Hercoss →](/es/invest/)
