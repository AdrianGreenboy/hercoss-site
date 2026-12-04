---
title: "PCIE_G5: PCIe Gen4/Gen5 para el espacio, un enlace que se repara solo"
layout: article
weight: 8
estado: "Pila PCIe completa en silicio · x4 a 16 GT/s (velocidad Gen4) · se enumera a sí mismo por su propio enlace, interrupciones MSI · 94 mil millones de palabras, 0 errores · 627 MB/s comprobados (4 dic 2026)"
hidecover: true
seotitle: "PCIE_G5: IP de controlador PCI Express Gen4/Gen5 europeo para el espacio — Hercoss"
summary: "El controlador PCI Express propio de Hercoss para el HERCOSS Exxo A1, escrito desde cero en VHDL-2008 sin bloques PCIe del fabricante ni IP con licencia. Ocho días después de la primera línea de código, toda la pila corre en silicio real: un enlace x4 a 16 GT/s por carril, entrega fiable con reintentos, lecturas, escrituras y completions, un espacio de configuración que se enumera por el enlace como lo haría un sistema operativo, e interrupciones MSI. 94 mil millones de palabras de datos escritas, leídas y comprobadas con cero errores, y una configuración que se repara sola en cada ciclo de reloj."
datos:
  - "Gen4 en silicio · Gen5 (32 GT/s) diseñado"
  - "Pila completa: física, enlace de datos, transacciones, configuración"
  - "Silicio: x4 a 16 GT/s, 94 mil mill. de palabras, 0 errores"
  - "BER < 7.8 × 10⁻¹⁴ en los cuatro carriles"
  - "Enumerado por su propio enlace · MSI"
  - "Configuración que se autorrepara, en silicio"
  - "~200 corridas de simulación por versión"
  - "Sin IP con licencia, sin bloque PCIe del fabricante"
---

{{< stats >}}
{{< stat "94 mil mill." "palabras de datos escritas, leídas y comprobadas por el enlace real en 10 minutos: cero erróneas, sin reintentos, sin timeouts" >}}
{{< stat "< 10⁻¹³" "tasa de error de bit en los cuatro carriles a 16 GT/s por carril: menor a 7.8 × 10⁻¹⁴" >}}
{{< stat "627 MB/s" "de tráfico leído y comprobado, 2.4× la versión anterior" >}}
{{< stat "8 días" "desde la primera línea de código hasta un dispositivo PCIe que se enumera a sí mismo por el enlace real, con interrupciones" >}}
{{< /stats >}}

{{< aviso "Proceso de patente en curso" >}}
Las funciones de fiabilidad de PCIE_G5 forman parte de un proceso de patente en
curso. Esta página dice qué hacen y qué se midió, nunca cómo funcionan.
{{< /aviso >}}

## Nuevo, 4 de diciembre: un dispositivo PCIe completo, en silicio

**PCIE_G5 ya no es solo una capa física. Toda la pila corre ahora en silicio
real:** entrenamiento del enlace y alineación de carriles, una capa de enlace de
datos que entrega de forma fiable con reintentos, una capa de transacciones con
lecturas, escrituras, completions y control de flujo, y un espacio de
configuración que enumera un sistema operativo. Todo escrito desde cero, **sin
bloques PCIe del fabricante ni IP con licencia**, y cada versión pasa una
regresión de unas 200 corridas de simulación antes de ir a la placa.

### Se encuentra a sí mismo, como lo haría un sistema operativo

{{< fig "pcie-enum.es.svg" "Versión 0.3.7.5 en la FPGA AMD Versal: el requester del núcleo enumera al completer del propio núcleo por el enlace real x4 a 16 GT/s por carril." >}}

Una función habla consigo misma por el enlace real. **El requester del núcleo
enumera al completer del propio núcleo, paso a paso, como lo haría un sistema
operativo:** lee los identificadores del dispositivo, mide y coloca su ventana
de memoria, recorre su lista de capacidades (gestión de energía, interrupciones
MSI, la capacidad PCI Express) y comprueba la velocidad y el ancho de enlace que
reporta el dispositivo. Después empieza el tráfico.

### Diez minutos, 94 mil millones de palabras, cero erróneas

{{< fig "pcie-endure.es.svg" "La prueba de resistencia en silicio: escrituras y lecturas continuas por el enlace x4 a 16 GT/s por carril, cada palabra leída de vuelta y comprobada." >}}

- **94 mil millones de palabras de datos escritas, leídas y comprobadas: cero
  erróneas.** Sin reintentos, sin timeouts.
- **Tasa de error de bit menor a 7.8 × 10⁻¹⁴ en los cuatro carriles.**
- **Interrupciones MSI demostradas de extremo a extremo:** unas 12,000 idas y
  vueltas de interrupción con cero errores, mientras el tráfico de datos seguía
  corriendo.
- **Enlace x4 a 16 GT/s por carril (velocidad Gen4),** entrenado por el núcleo y
  estable.

### 2.4× más rápido, encontrado por el propio chip

{{< fig "pcie-thru.es.svg" "Rendimiento de tráfico leído y comprobado en silicio: 627 MB/s, 2.4× la versión anterior." >}}

**627 MB/s de tráfico leído y comprobado, 2.4× la versión anterior.** La mejora
se encontró con los contadores de hardware propios del núcleo, que muestran
dónde espera la ruta de datos. **La siguiente versión ataca el siguiente cuello
de botella, que esos contadores ya identificaron,** y mide el techo real del
enlace x4.

## Hecho para sobrevivir

La mayoría de los controladores PCIe suponen que el silicio nunca cambia un
bit. **PCIE_G5 está hecho para chips que deben seguir funcionando en el espacio
y en entornos hostiles.** El núcleo puede inyectar a propósito los fallos que
está diseñado para sobrevivir, y después demuestra en hardware real que cada
uno se detecta y se atiende exactamente una vez, en cada corrida.

{{< fig "pcie-survive.es.svg" "Fallos que el núcleo se inyecta a sí mismo en silicio, y el resultado de cada uno." >}}

- **Configuración que se autorrepara.** Todo lo que el sistema operativo programa
  en el dispositivo, la ventana de direcciones, las habilitaciones, los ajustes
  de interrupciones, se revisa y se corrige en cada ciclo de reloj. **Una
  perturbación por radiación desaparece en el siguiente ciclo y nunca se ve
  desde fuera.** Una perturbación doble lleva al dispositivo a un estado seguro
  definido; el lado del driver lo vuelve a enumerar automáticamente y sigue.
  **En la placa: una perturbación doble inyectada, recuperación automática, cero
  datos corruptos.**
- **Un watchdog que responde por una aplicación atascada.** Si la lógica detrás
  del enlace PCIe se cuelga, el host recibe al instante un error estándar y
  limpio en lugar de un timeout largo.
- **Poison en lugar de silencio.** Los datos en los que no se puede confiar se
  marcan como tales, nunca se entregan como si fueran buenos.
- **Control de flujo que se revisa solo.** La contabilidad de créditos entre los
  dos extremos del enlace se audita en operación y se repara si una
  perturbación la corrompe.
- **Un bloqueo mutuo atrapado antes de llegar al hardware.** El entorno de
  verificación encontró un bloqueo mutuo raro a nivel de protocolo, y se eliminó
  del diseño antes de que pudiera aparecer en la placa.

## Ocho días, de la primera línea a un dispositivo enumerado

{{< fig "pcie-timeline.es.svg" "De la primera línea de código el 27 de noviembre a un dispositivo que se enumera a sí mismo el 4 de diciembre. Cada paso en silicio, salvo la negociación de velocidad de Gen1 a Gen5, que está en simulación." >}}

Cada versión pasa por **simulación → síntesis → placa → resultado publicado.**
Así llegó PCIE_G5 de un enlace que se entrenaba solo el 27 de noviembre a un
dispositivo PCIe completo el 4 de diciembre: **semanas, no años.**

## 30 de noviembre: se sostiene, y escala a 16 carriles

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
**cierra timing en FPGA con 16 carriles a 250 MHz sin ninguna ruta fallida.**
En esta arquitectura Gen5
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

{{< fig "pcie-status.es.svg" "Cada parte de PCIE_G5 y su estado al 4 de diciembre de 2026, con el tipo de evidencia de cada una." >}}

| Parte | Estado al 4 dic 2026 | Evidencia |
|---|---|---|
| Capa física, 128b/130b, entrenamiento del enlace, alineación de carriles | Escrita | **En silicio** en x4, 16 GT/s por carril; todas las velocidades y 1–16 carriles en simulación |
| Capa de enlace de datos: entrega fiable con reintentos, control de flujo | Escrita | **En silicio**: 94 mil millones de palabras, sin reintentos necesarios, cero errores |
| Capa de transacciones: lecturas, escrituras, completions | Escrita | **En silicio** |
| Espacio de configuración, enumerado por el enlace | Escrito | **En silicio**: IDs, ventana de memoria, lista de capacidades, estado del enlace |
| Interrupciones MSI | Escritas | **En silicio**: unas 12,000 idas y vueltas, cero errores, con tráfico |
| Configuración que se autorrepara, watchdog, poison, auditoría de créditos | Escritos | **En silicio**, con fallos que el núcleo se inyecta a sí mismo |
| Negociación de velocidad de Gen1 a Gen5, ecualización | Escritas | En simulación |
| Velocidad Gen5 (32 GT/s), enlaces x8 y x16, MSI-X, BAR de 64 bits, reporte avanzado de errores | Planeado | |
| Contra un PC host real o un dispositivo de terceros; conformidad PCI-SIG | Hito posterior | Necesita otra placa |

**Ritmo:** empezó el 27 de noviembre de 2026; ocho días después toda la pila
corre en silicio. Cada versión pasa primero una regresión de unas 200 corridas
de simulación.

## Timing

{{< fig "pcie-timing.es.svg" "Timing en la FPGA AMD Versal xcve2302-1LP, fuera de contexto. En esta arquitectura Gen5 necesita unos 246 MHz y Gen4 unos 123 MHz." >}}

- **Capa 128b/130b, 4 carriles:** 286 MHz. La primera versión llegó a 138 MHz;
  una ronda de rediseño después, 286 MHz.
- **Capa 8b/10b:** 270 MHz con 16 carriles, tras tres rondas de trabajo.
- **Capa física completa con entrenamiento y ecualización:** 4 carriles cierran
  a 265 MHz; **16 carriles cierran a 250 MHz sin ninguna ruta fallida.**

## Límites, con honestidad

- **Validado hasta ahora en loopback en una placa:** el núcleo habla consigo
  mismo por el enlace físico. Aún no contra un host o dispositivo de terceros.
- **32 GT/s (Gen5) es el objetivo de diseño. La velocidad demostrada hoy es
  16 GT/s (Gen4),** en cuatro carriles: la placa disponible hoy está limitada a
  cuatro carriles y a velocidad Gen4.
- **El arranque a 2.5 GT/s, el cambio de velocidad y la ecualización solo están
  demostrados en simulación.**
- **Varios detalles del protocolo están implementados a partir de la
  especificación** y tienen programada una verificación formal contra los
  documentos oficiales de PCI-SIG antes del tape-out.
- **627 MB/s todavía no es el techo del enlace.** Es el tráfico leído y
  comprobado de hoy; la siguiente versión trabaja en el siguiente cuello de
  botella.
- **Los retimers** en el camino todavía no están soportados.

## Hoja de ruta

1. **Hecho, 27 nov 2026:** primer silicio, x4 a 16 Gb/s, enlace entrenado por el
   núcleo, una hora con cero errores, autorreparación medida.
2. **Hecho, 28–30 nov 2026:** capa física completa, negociación de velocidad de
   Gen1 a Gen5 y ecualización en simulación; 16 carriles cierran timing.
3. **Hecho, 3–4 dic 2026, en silicio:** capa de enlace de datos, capa de
   transacciones, espacio de configuración, enumeración por el enlace,
   interrupciones MSI, configuración que se autorrepara; rendimiento × 2.4.
4. **Siguiente, en curso:** el siguiente paso de rendimiento, estadísticas de
   hardware de 64 bits para pruebas de resistencia largas, y medir el techo real
   del enlace x4.
5. **Después:** velocidad Gen5 (32 GT/s por carril), enlaces x8 y x16 para el
   A1, MSI-X y BAR de 64 bits, reporte avanzado de errores.
6. **Operación contra un PC host real,** y verificación formal de conformidad
   con la especificación de PCI-SIG.
7. **Integración en el [HERCOSS Exxo A1](/es/projects/hercoss-exxo-a1/)** junto a
   la red en chip [NOC_512](/es/projects/noc-512/), el tejido de procesadores
   [RV128IMAC](/es/projects/rv128imac/), el controlador de memoria
   [DDRC_72](/es/projects/ddrc-72/) y el núcleo de seguridad post-cuántica
   [PQ_LSL](/es/projects/pq-lsl/).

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
