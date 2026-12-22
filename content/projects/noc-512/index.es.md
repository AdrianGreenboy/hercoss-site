---
build:
  publishResources: false
title: "NOC_512 — la red en chip que se repara sola del Exxo A1"
layout: article
weight: 3
estado: "22 dic 2026, v0.71: calidad de servicio en silicio a los 250 MHz completos, cero rutas fallidas, prueba de una hora con un maestro urgente y 0 errores; +3.2 % de lógica, sin ceder reloj · 21 dic 2026, v0.69.1: en silicio a 250 MHz con cero rutas fallidas, prueba de una hora con 255.0 mil millones de ráfagas AXI4 y 0 errores; control del router demostrado formalmente otra vez con la nueva protección; formato de paquete listo para P2 · 16 dic 2026, v0.67: timing cerrado a 250 MHz con cero rutas fallidas; una hora en silicio, 255,000 millones de ráfagas AXI4, 0 errores, firewall armado; ECC de router en silicio · Nunca bloquearse, probado en silicio: 36 de 36 casos de slave bloqueado aislados en cerca de 1 ms, ningún master esperando · una hora con todas las protecciones: ≈ 289 mil millones de ráfagas AXI4, 0 errores (255 MHz)"
hidecover: true
seotitle: "NOC_512 — red en chip AXI4 de 512 bits que se repara sola, para el espacio, validada en silicio — Hercoss"
summary: "La red en chip del HERCOSS Exxo A1: datos de 512 bits, AXI4 completo en cada puerto, una malla de 5 × 5 con un plano de paquetes y un plano de carriles de stream con latencia fija, hecha para seguir funcionando cuando fallan partes del chip. En silicio, con todas las protecciones activas, llevó unos 289 mil millones de ráfagas AXI4 y 161 mil millones de paquetes de stream en una hora con cero errores, mientras uno de sus nodos se mataba y revivía 405,476 veces. Cada vez la red encontró su propio desvío en 150–157 ciclos y no perdió ninguna palabra. El control de su router está demostrado formalmente, y la lógica que da respuesta a cada petición AXI4, pase lo que pase, ya está probada en silicio: cada slave bloqueado a propósito con tráfico a tope quedó aislado en cerca de 1 ms, y ningún master se quedó esperando."
datos:
  - "v0.71: calidad de servicio en silicio a 250 MHz, cero rutas fallidas (22 dic)"
  - "v0.69.1: 250 MHz, cero rutas fallidas (21 dic)"
  - "Control del router demostrado otra vez con la nueva protección"
  - "255 mil mill. de ráfagas AXI4 en 1 h, 0 errores (v0.67)"
  - "≈ 289 mil mill. de ráfagas AXI4 en 1 h, 0 errores"
  - "405,476 nodos matados en esa hora"
  - "Se cura en 150–157 ciclos, 0 palabras perdidas"
  - "Router: 4 propiedades demostradas formalmente"
  - "Nunca bloquearse, probado en silicio: 36 / 36 casos"
  - "Timing cerrado a 255 MHz"
---

{{< stats >}}
{{< stat "0" "rutas de timing fallidas a 250 MHz en la v0.71 con calidad de servicio activa, una hora en silicio, 255 mil millones de ráfagas AXI4 y cero errores con un maestro urgente (22 dic)" >}}
{{< stat "−38 %" "espera media de un paquete urgente en una salida de router disputada, de 6.3 a 3.9 ciclos, en simulación, sin costo de frecuencia de reloj (22 dic)" >}}
{{< stat "180.7 M" "ciclos superados con una copia del estado de control corrupta, 0 errores" >}}
{{< stat "36 / 36" "slaves bloqueados a propósito en silicio, cada uno aislado en cerca de 1 ms mientras todos los masters seguían corriendo" >}}
{{< stat "≈ 289,000 M" "ráfagas AXI4 (289 mil millones) en una hora en silicio con todas las protecciones, cero errores" >}}
{{< stat "405,476" "veces se mató y revivió un nodo en esa misma hora" >}}
{{< stat "0" "palabras perdidas al curarse: cada curación en 150–157 ciclos, encontrada por la propia red" >}}
{{< stat "4 / 4" "propiedades del control del router demostradas formalmente, sin límite de profundidad" >}}
{{< /stats >}}

{{< aviso "Análisis de patente en curso" >}}
Esta página informa lo que logra NOC_512. Cómo funcionan sus mecanismos de
protección, de búsqueda de rutas y de autorreparación no se publica mientras
haya un análisis de patente en curso.
{{< /aviso >}}

## En pocas palabras

Todo chip grande es una ciudad de bloques: clústeres de procesadores,
Ethernet, PCIe, motores de IA, convertidores de radio, memoria. La red en chip
es su sistema de calles. **Si se cierra una calle, la ciudad se detiene.**

**NOC_512** es la red en chip del
[HERCOSS Exxo A1](/es/projects/hercoss-exxo-a1/): **datos de 512 bits, AXI4
completo en cada puerto**, y una malla de 5 × 5 que conecta clústeres de CPU,
tejido FPGA, PCIe Gen5, Ethernet de terabits, arreglos de IA, convertidores y
memoria. Tiene dos planos: un **plano de paquetes** para transacciones AXI4 y
un **plano de circuitos** con carriles de stream de latencia fija. Cada capa
está hecha para seguir funcionando cuando fallan partes del chip: **ECC de
extremo a extremo, estado de control triplicado, streams enviados por rutas
disjuntas, desvío automático y una búsqueda de rutas que hace la propia red en
hardware, sin tabla y sin software.**

Hoy corre en silicio real y ha pasado horas de pruebas con inyección de fallos
con cero errores. Desde el 22 de diciembre también da prioridad al tráfico urgente en cada router, en silicio, al reloj completo.

## Actualización, 22 de diciembre: calidad de servicio en silicio {#qos}

**NOC_512 v0.71 pone en silicio el primer servicio del sistema, la calidad de
servicio, a los 250 MHz completos:** cero rutas fallidas, toda la batería de
pruebas superada, y una prueba de una hora con un maestro marcado como urgente
terminó con **cero errores.**

La calidad de servicio permite al software marcar como urgente el tráfico de
cualquier maestro en tiempo de ejecución. **Los paquetes urgentes pasan por
delante de los normales en cada router, y el tráfico normal conserva una parte
garantizada, así que las transferencias masivas no pueden quedarse sin servir.**
Para el Exxo A1 esto permite que los convertidores, Ethernet y PCIe mantengan su
temporización mientras las transferencias masivas corren a plena velocidad.

{{< fig "noc-qos22.es.svg" "Calidad de servicio en cada router: lo urgente pasa primero, lo normal conserva una parte garantizada. Abajo: los paquetes urgentes esperan un 38 % menos en una salida de router disputada (simulación), sin costo de frecuencia de reloj. Ilustración del resultado, no del método." >}}

| Medido | Resultado |
|---|---|
| Timing a 250 MHz | Cerrado con **cero rutas fallidas**, peor slack +0.004 ns (+0.006 ns antes del servicio): **sin ceder frecuencia de reloj** |
| Área | **+3.2 % de lógica** y +1.5 % de flip-flops en todo el diseño de prueba |
| Prueba de una hora con un maestro urgente | **21.25 mil millones de lotes, 255.0 mil millones de ráfagas AXI4,** 158.3 mil millones y 118.7 mil millones de paquetes de flujo, **0 errores,** firewall armado en cada puerto, contador de errores de memoria del router en cero |
| Pruebas anteriores repetidas | Firewall, triple redundancia, ECC, protección de circuitos, nunca colgarse y re-ruteo **pasan todas otra vez** |
| Espera de un paquete urgente en una salida de router disputada (simulación) | Media **6.3 → 3.9 ciclos**, peor caso **11 → 6 ciclos** |
| Prioridad en la malla de prueba en silicio | El maestro urgente terminó 0.4–0.5 % antes y los demás 0.2 % después, cero errores |

**Por qué la cifra de prioridad en silicio es pequeña:** la malla de prueba 2 × 2
casi no tiene contención, así que hay poco que ganar con la prioridad. Demuestra
que el servicio funciona y no perturba nada. Medir la ganancia de latencia con
contención fuerte en silicio es el siguiente paso.

{{< fig "noc-qoscost22.es.svg" "Lo que costó la calidad de servicio, por qué la variante elegida conserva el reloj completo, y lo que muestra la pequeña malla de prueba en silicio." >}}

**Se construyeron y midieron dos variantes del servicio.** La más estricta
ahorraba menos de un ciclo por salto a los paquetes urgentes, pero fallaba los
250 MHz por 0.5 ns, cerca del 11 % del reloj de toda la red. La variante elegida
no cuesta ninguna frecuencia; la más estricta sigue disponible como opción de
compilación.

{{< fig "noc-v071.es.svg" "Cuatro versiones al mismo reloj de 250 MHz, con el mismo tráfico y cero errores cada vez, en silicio FPGA en nuestro laboratorio." >}}

**Cuatro versiones, mismo reloj, mismo tráfico hasta el último dígito mostrado,
cero errores cada vez:** ninguna protección, ninguna preparación para P2 y ahora
tampoco el primer servicio del sistema han costado rendimiento.

## Actualización, 21 de diciembre: v0.69.1 en silicio, demostraciones renovadas {#v0691}

**NOC_512 v0.69.1 cierra timing a 250 MHz con cero rutas fallidas, pasa una
prueba completa de una hora en silicio FPGA con cero errores, y el control de su
router vuelve a estar demostrado formalmente con la nueva protección.** La
versión lleva el formato de paquete para los próximos servicios del sistema y
movió exactamente el mismo tráfico que las dos versiones anteriores.

{{< fig "noc-v0691.es.svg" "Tres versiones al mismo reloj de 250 MHz, con el mismo tráfico y cero errores cada vez, en silicio FPGA en nuestro laboratorio. Abajo: un solo cambio estructural llevó el paquete más ancho de 352 rutas fallidas a cero." >}}

| Paso | Resultado |
|---|---|
| Demostraciones del router renovadas | Las cuatro propiedades de control del router (créditos, devolución de crédito, forma de paquete, ningún flit de la nada) están **demostradas otra vez sin límite en el número de ciclos**, ahora en el router con estado de ruteo corregido por ECC, depuración en segundo plano y prebúsqueda de ruta. También se superó una comprobación acotada de 16 ciclos desde el reset, tras 55 horas de solver |
| Formato de paquete listo para P2 | La cabecera creció **14 bits** para los próximos servicios del sistema, dentro de la corrección de errores de cabecera existente: **sin bits de control nuevos, sin cambios en ningún campo antiguo.** El flit tiene ahora 808 bits |
| v0.69.1 en silicio a 250 MHz | Timing cerrado con **cero rutas fallidas** (peor slack +0.006 ns). Batería completa de la placa superada; prueba de una hora: **21.25 mil millones de lotes, 255.0 mil millones de ráfagas AXI4, cero errores,** firewall armado en cada puerto, contador de errores de memoria del router en cero |

{{< fig "noc-flit21.es.svg" "El paquete creció 14 bits para los servicios del sistema de P2, dentro de la corrección de errores de cabecera existente." >}}

El paquete más ancho costó primero timing: 352 rutas fallidas. El mapa de rutas
señaló una cadena dentro de la lógica de orden de las interfaces de red; **un
solo cambio estructural la eliminó, y con ella las 352 rutas fallidas,** con un
comportamiento idéntico ciclo a ciclo.

| Versión | Flit | Peor slack a 250 MHz | Rutas fallidas | Prueba de una hora |
|---|---|---|---|---|
| v0.62.2 | 794 bits | −0.010 ns | 45 | 21.25 mil millones de lotes, 0 errores |
| v0.67 | 794 bits | 0.000 ns | 0 | 21.25 mil millones de lotes, 0 errores |
| **v0.69.1** | **808 bits** | **+0.006 ns** | **0** | **21.25 mil millones de lotes, 0 errores** |

**Tres versiones, mismo reloj, mismo tráfico hasta el último dígito mostrado,
cero errores cada vez:** ninguna protección ni ninguna preparación para P2 ha
costado rendimiento hasta ahora.

{{< fig "noc-proof21.es.svg" "Las cuatro propiedades de control del router, demostradas formalmente otra vez sin límite de ciclos, en el router protegido." >}}

## Nuevo, 16 de diciembre: v0.67, cada router protege ahora su propia memoria {#v067}

**NOC_512 v0.67 cierra timing a 250 MHz con cero rutas fallidas y pasa una
prueba continua de una hora en silicio con cero errores.** La versión añade
almacenamiento con corrección de errores dentro de cada router, con limpieza
en segundo plano, un modo opcional de triple redundancia completa y una ruta
de decisión más rápida en cada interfaz de red. Cuesta **cerca de 1 % más de
lógica y ni un solo ciclo de rendimiento:** la prueba movió el mismo tráfico
que la versión anterior al mismo reloj. El firewall de hardware estuvo armado
en cada puerto todo el tiempo.

{{< fig "noc-v067.es.svg" "NOC_512 v0.67 en silicio FPGA en nuestro laboratorio: una malla de autoprueba de 2 × 2 con cuatro maestros AXI4, cuatro memorias, tres flujos y el firewall armado." >}}

Todas las pruebas en placa de la versión pasaron:

{{< fig "noc-tests67.es.svg" "Las nueve pruebas en placa de v0.67, todas aprobadas en silicio FPGA." >}}

| Prueba | Qué hace | Resultado |
|---|---|---|
| Una hora continua | Todos los maestros y flujos a carga completa durante 3,600 s | **255,000 millones de ráfagas AXI4,** 158,300 y 118,700 millones de paquetes de flujo, **0 errores** |
| Triple redundancia | Una copia del estado de control corrompida en cada ciclo | **180.7 millones de ciclos con una copia errónea, 0 errores** |
| ECC | Fallos de uno y dos bits inyectados en flits | **10.5 millones de flits corregidos,** cada doble fallo detectado |
| Nunca se cuelga | Slaves colgados de tres formas, lecturas perdidas en silencio | 12 casos de cuelgue y 4 lecturas perdidas: **cada petición respondida, ningún maestro esperó** |
| Re-ruteo | Una ruta cortada con tráfico y luego reparada | El tráfico pasó a una ruta de reserva y volvió, **ninguna palabra perdida** |
| Firewall | Control de acceso con tráfico aleatorio | **Validado en silicio:** 200,000 peticiones aleatorias respondidas según la configuración, ninguna escritura denegada llegó a memoria |
| Memoria de routers | Contador de errores del nuevo ECC de router tras la prueba | **0** |

### Cierre de timing guiado por datos

La nueva protección costó timing al principio: el diseño fallaba 250 MHz por
hasta 0.207 ns. En lugar de adivinar, cada build se mapeó ruta por ruta con una
herramienta propia, que mostró exactamente adónde había movido cada cambio el
cuello de botella. **Dos versiones después, 1,417 rutas fallidas se volvieron
cero.**

{{< fig "noc-endpoints67.es.svg" "De 1,417 rutas fallidas a cero en dos versiones, a 250 MHz." >}}

Lo lograron tres cambios estructurales, y cada uno se comprobó ciclo a ciclo
contra la versión anterior en simulación, con resultados idénticos en cada
regresión, antes de ir a silicio. El plano de paquetes sin protección ha
corrido en el mismo silicio hasta 375 MHz; la red completamente protegida corre
a 250 MHz en este grado de velocidad FPGA de bajo consumo.

### 25 bloques, una red

Cada bloque del A1 se comunica por NOC_512: los 16 núcleos RV128IMAC, el tejido
FPGA, tres puertos PCIe Gen5 x16, Ethernet de 1.6 Tb/s y 400 Gb/s, el arreglo
de IA, los convertidores y RF, la memoria externa y el nodo de arranque y
criptografía.

{{< fig "noc-floor67.es.svg" "25 bloques, una red: el plano del Exxo A1 sobre NOC_512. La malla completa de 5 × 5 corre en simulación." >}}

Dos planos trabajan lado a lado en la misma malla. El **plano de paquetes**
lleva transacciones AXI4 completas entre cualquier maestro y cualquier esclavo,
con ECC de extremo a extremo en cada flit; a 250 MHz un enlace de 512 bits
mueve **128 Gb/s en cada sentido.** El **plano de flujos** lleva carriles a
velocidad de línea para Ethernet, PCIe, convertidores e IA, reconfigurables con
el chip en marcha y protegidos por rutas disjuntas: **57 carriles, 7.73 Tb/s de
datos útiles** en el plan del A1.

### Funciones de producción hoy

| Función | Qué le da al chip | Estado |
|---|---|---|
| AXI4 completo, datos de 512 bits, direcciones de 64 bits | Cualquier maestro a cualquier esclavo, ráfagas de hasta 256 beats | Silicio |
| Orden por ID en cada interfaz de red | Las transacciones con un mismo ID nunca se adelantan | Silicio |
| ECC de extremo a extremo en cabecera y datos | Errores de un bit corregidos, de dos bits detectados | Silicio |
| ECC en el estado de ruteo de cada router, con limpieza | Alteraciones en rutas guardadas se encuentran y corrigen en segundo plano | **Silicio (v0.67)** |
| Estado de control triplemente redundante | Sigue funcionando con una copia corrupta | Silicio |
| Opción de triple redundancia completa por familia de bloques | Votadores y lógica también triplicados, a elegir por familia | Simulación |
| Nunca se cuelga | Nodos ausentes, tiempos límite, cuarentena, slaves colgados aislados | Silicio |
| Firewall de hardware | Control de acceso entre dominios de seguridad, arranque cerrado | **Validado en silicio** |
| Calidad de servicio | Lo urgente pasa primero en cada router, lo normal nunca se queda sin servir, prioridad por maestro fijada por software en tiempo de ejecución | **Silicio (v0.71)** |
| Plano de flujos por circuitos, protegido por rutas disjuntas | Carriles a velocidad de línea; una ruta muerta o bits invertidos no cuestan ninguna palabra | Silicio |
| Re-ruteo automático y búsqueda de rutas en hardware | Una ruta nueva en unos 150 ciclos cuando muere un nodo, sin software | Silicio |
| Propiedades de control del router | Créditos, retorno de créditos, forma del paquete, ningún flit de la nada | **Demostradas formalmente (sin límite)** |
| Malla completa del A1 de 5 × 5 | Los 25 bloques, campañas de nodos muertos | Simulación: un nodo muerto, ninguna palabra perdida |

### Siguiente: P2, los servicios del sistema

Con transporte, protección y seguridad listos, la fase P2 añade los servicios
que hacen de NOC_512 el sistema nervioso del chip y no solo su cableado.

{{< fig "noc-p2.es.svg" "Fase P2: los cuatro servicios del sistema que vienen." >}}

Cada servicio se construye con el mismo estándar que el resto de la red:
activable al compilar, verificado ciclo a ciclo contra la versión anterior y
validado en silicio. El primer servicio, **la calidad de servicio, está en silicio desde la v0.71** con sus clases de prioridad, y su regulación de ancho de banda viene después; el formato de paquete ya lleva los campos que necesitan los otros tres, y desde el 21 de diciembre las demostraciones del router cubren la nueva protección del estado de ruteo.

## Nuevo, 9 de diciembre: un master nunca se queda esperando, probado en silicio

Una interconexión de producción tiene que responder **cada petición, pase lo
que pase.** El 9 de diciembre NOC_512 lo demostró en la placa. La memoria
detrás de cada uno de los cuatro nodos se bloqueó a propósito de tres formas
distintas, una tras otra, mientras cuatro masters AXI4 y tres flujos corrían a
tope, y luego volvió. **36 casos, 36 superados.**

{{< fig "noc-hang36.es.svg" "Cada slave bloqueado de tres formas en silicio a 255 MHz con tráfico a tope: aislado en cerca de 1 ms, ningún master esperando, ningún error tras la recuperación." >}}

| Corrida | Casos | Aislado tras | Masters esperando | Errores tras recuperar | Palabras de flujo perdidas |
|---|---|---|---|---|---|
| Semilla de tráfico 1 | 12 | 0.97–1.02 ms | **0** | **0** | **0** de 378 M paquetes |
| Semilla de tráfico 77 | 12 | 0.97–1.03 ms | **0** | **0** | **0** de 378 M paquetes |
| Tráfico sin pausas | 12 | 0.99–1.02 ms | **0** | **0** | **0** de 496 M paquetes |

El límite de tiempo de la unidad de slave es de 1.03 ms en esta versión; lo
elige el integrador del chip. La misma versión cierra timing a **255 MHz con
+0.044 ns de margen**, y pasa también todas las pruebas en placa anteriores.

### El camino de vuelta a la normalidad

Lo difícil de un diseño tolerante a fallos no es la falla, es **el camino de
vuelta.** La prueba en placa se escribió primero como simulación. En su
primera corrida la red hizo exactamente lo que debía mientras el slave estaba
bloqueado, y luego mostró cientos de errores cuando el slave regresó: el
aislamiento se levantaba a mitad de un paquete. La liberación se rediseñó para
que espere el límite de un paquete y vacíe antes el lado de la red de ese
puerto. La simulación pasó con cuatro configuraciones distintas, y **la placa
pasó luego 36 de 36 casos al primer intento.**

## Una hora, todas las protecciones, cero errores (8 de diciembre)

La última versión lleva **todas las protecciones a la vez, más el orden AXI4,
la búsqueda de rutas en hardware y la nueva lógica para nunca bloquearse**, y
aun así cierra timing a **255 MHz**, el mismo reloj que antes de esa lógica. En la placa
corrió una hora con tráfico completo mientras uno de sus switches de stream se
mataba y revivía al azar, desde seguido hasta cada 20 ms.

{{< fig "noc-soak6.es.svg" "Una hora en silicio con todas las protecciones activas, 255 MHz, placa propia. La última versión." >}}

| En esa hora, en silicio | |
|---|---|
| Ráfagas AXI4 | **≈ 289 mil millones, cero errores** (24.08 mil millones de lotes de prueba × 12 ráfagas; la misma hora antes de la lógica sin bloqueos dio ≈ 294 mil millones) |
| Paquetes de stream | **161 mil millones, cero errores** |
| Nodo matado y revivido | **405,476 veces** |
| Tiempo para curarse, siempre | **150–157 ciclos (0.59–0.62 µs)**, media de 150.8 ciclos, con el desvío encontrado por la propia red |
| Palabras perdidas al curarse | **0**: mientras tanto el guardián reconstruye cada palabra |

### La última versión, prueba por prueba

Placa: prototipo FPGA de nuestro laboratorio. La autoprueba es una
red de 2 × 2 con cuatro masters AXI4, tres circuitos de stream y un stream
protegido por dos rutas disjuntas, controlada por una herramienta Linux en la
placa.

| Lo que se le hace al chip | Resultado en silicio |
|---|---|
| Una petición a un nodo que no existe; luego cada slave bloqueado de tres formas con tráfico a tope y recuperado | **DECERR para el nodo inexistente; 36 de 36 casos superados** |
| Tráfico AXI4 completo en cuatro masters y tres streams | **96 millones de ráfagas, 0 errores** |
| Fallos de un bit en las unidades de datos, luego de dos bits | **10.5 millones corregidos; cada fallo doble detectado** |
| Una de tres copias del estado de control equivocada en cada ciclo | **163 millones de ciclos con una copia mala, 48 millones de ráfagas, 0 errores**; repetido con una segunda semilla de tráfico |
| Una ruta muerta, luego bits volteados, luego palabras dañadas dentro del receptor | **191 millones de palabras reconstruidas, 0 perdidas.** Con una ruta muerta *y* bits volteados sí se pierden palabras, y **cada una se cuenta** |
| Un switch de stream matado con tráfico | El carril vuelve tras 150 ciclos, encontrado por la red, todo se devuelve después, **0 palabras perdidas** |
| El switch matado y revivido al azar durante una hora | **405,476 muertes, cada curación en 150–157 ciclos, 0 palabras perdidas, 0 errores AXI4** |

## Un master nunca se queda esperando

Una interconexión de producción debe dar **una respuesta a cada petición, pase
lo que pase.** NOC_512 lo hace, en sus dos puentes, y mantiene el orden AXI4
por ID mientras lo hace.

{{< fig "noc-neverhang.es.svg" "Cada petición AXI4 recibe exactamente una respuesta, en orden AXI4, aunque un nodo, un slave o una dirección estén mal. Probado en silicio a 255 MHz; el límite por transacción, en simulación." >}}

| Situación | Qué hace NOC_512 | Medido |
|---|---|---|
| Dirección sin nodo | La unidad de master responde DECERR ella misma, con el número correcto de beats | **Silicio:** DECERR en una lectura y en una escritura |
| Mismo ID AXI4 hacia dos nodos distintos | La segunda espera a la primera: se mantiene el orden AXI4 | Simulación: **16 errores de orden sin él, 0 con él** |
| Un slave deja de aceptar peticiones | Su unidad de slave lo aísla y responde cada petición con un error | **Silicio:** aislado tras 0.97–1.03 ms |
| Un slave se detiene a mitad de una ráfaga de lectura | Su unidad de slave cierra el paquete; la unidad de master completa la ráfaga con beats de error | **Silicio:** aislado tras 0.97–1.02 ms |
| Un slave acepta peticiones y nunca responde | El nodo entra en cuarentena: peticiones abiertas respondidas con error, respuestas tardías descartadas, nuevas respondidas al instante | **Silicio:** cuarentena en cada caso; siguiente petición respondida en **7 ciclos** (simulación) |
| Un slave pierde una transacción y sigue respondiendo las demás | Cada transacción tiene su propio límite de tiempo; la perdida recibe su error | Simulación: error tras **259 ciclos**, límite 256; versión para placa en curso |
| El slave se repara | Su dueño lo reinicia y lo pide de vuelta; la red lo readmite en el límite de un paquete | **Silicio:** cero errores tras cada una de las 36 recuperaciones |

**Qué está probado en silicio y qué todavía no:** las respuestas de error, el
aislamiento y la cuarentena están probados en silicio a 255 MHz. El límite de
tiempo por transacción está probado en simulación, y su versión para placa
está en curso.

## Demostrado formalmente, no solo probado

Una prueba muestra lo que pasa en los casos que uno intenta. **Una
demostración formal cubre todos los casos.** Decimos *demostrado formalmente*
solo donde la demostración no tiene límite de profundidad, y *verificado
formalmente hasta N ciclos* en todo lo demás.

| Bloque | Propiedad | Resultado |
|---|---|---|
| Router de paquetes | Nunca envía sin crédito; nunca devuelve más crédito que flits recibidos; los paquetes salen enteros y nunca intercalados; nunca envía más flits de los que tiene | **Demostrado formalmente, sin límite de profundidad.** Las cuatro juntas se vuelven a demostrar en **77 segundos**. Demostradas otra vez el 21 de diciembre en el router con estado de ruteo corregido por ECC, depuración en segundo plano y prebúsqueda de ruta; una comprobación acotada de 16 ciclos desde el reset superada tras 55 horas de solver |
| Malla de stream de 2 × 2 | Sin lazos de circuito, sin entregas al circuito equivocado, cada carril vuelve a casa | Verificado formalmente hasta 20 y 44 ciclos |
| Búsqueda de rutas en hardware | Comportamiento correcto de la lógica de búsqueda de un nodo | Verificado formalmente hasta 32 ciclos |
| Su versión triplicada | Una rebanada entera rota de forma arbitraria: sigue correcta | Verificado formalmente hasta 16 ciclos |

{{< detalle "Alcance de la demostración del router" >}}
Un router, con vecinos que siguen el protocolo de créditos. La carga útil se
reduce a 4 bits en la demostración; esto cubre los 512 bits completos porque el
router nunca lee la carga útil. Ese último paso es un argumento de diseño, no
un resultado de la herramienta.
{{< /detalle >}}

## Cada nivel de protección, medido en silicio

Cada protección se añadió por separado, se llevó a la placa y **corrió una
hora a plena carga** antes de añadir la siguiente. **Cada nivel: cero
errores.**

{{< fig "noc-protclock.es.svg" "Reloj probado en silicio para cada nivel de protección, de 375 MHz sin protección a 255 MHz con todas activas. Una hora cada uno, cero errores." >}}

| Configuración | Reloj | Ráfagas AXI4 en la hora |
|---|---|---|
| Sin protección | 375 MHz | 491,570 millones |
| + ECC de extremo a extremo | 375 MHz | 437,630 millones |
| + estado de router y enlace triplicado | 300 MHz | 350,107 millones |
| + puentes y configuración de streams triplicados | 285 MHz | 332,598 millones |
| + guardián de circuito por rutas disjuntas | 275 MHz | 320,931 millones |
| + FIFOs protegidas, memorias de puente triples | 275 MHz | 320,928 millones |
| + desvío automático con regreso de prueba | 265 MHz | 309,260 millones |
| Unidad de datos de 794 bits para el chip 5 × 5 | 265 MHz | 309,261 millones |
| + búsqueda de rutas en hardware, orden AXI4 | 255 MHz | ≈ 294,000 millones, con 405,478 nodos matados |
| **+ nunca bloquearse: respuestas de error, timeouts, cuarentena** | **255 MHz** | **≈ 289,000 millones, con 405,476 nodos matados** |

**La protección cuesta reloj en una FPGA. Cada paso se midió, no se estimó, y
ninguno costó un solo error.** En el chip A1 esta lógica es silicio dedicado,
no tejido FPGA.

{{< detalle "¿Qué significan las cifras de reloj de la FPGA para el chip?" >}}
Se miden en una FPGA, no en el Exxo A1. El reloj del chip depende del nodo de
fabricación; el A1 apunta a unos 1.5 GHz para la red. En la FPGA, 1.6 Tb/s por
un solo enlace de 512 bits necesitaría 3.1 GHz, por eso el tráfico masivo se
reparte en varios circuitos de stream en paralelo.
{{< /detalle >}}

{{< fig "noc-why.svg" "Reloj necesario para 1.6 Tb/s en un enlace de 512 bits, frente a los techos medidos en la FPGA." >}}

## La historia de ingeniería de esta semana: de −2.6 ns a +0.066 ns

Añadir el orden AXI4 hizo que la versión de 255 MHz **fallara timing por
2.6 ns.** Cinco compilaciones después cierra con margen: la decisión de orden
pasó a registros, la búsqueda se puso en pipeline, los contadores del receptor
también, y por último el chequeo de integridad de 544 bits del receptor de
stream salió de su lazo crítico gracias a un precálculo algebraico,
**verificado contra el cálculo completo para cada caso.**

{{< fig "noc-closure.es.svg" "Peor holgura de cinco compilaciones seguidas a 255 MHz en una FPGA. La última cumple timing." >}}

**Mismo comportamiento, bit a bit:** los resultados de la prueba de una hora no
cambiaron y el diseño cumple 255 MHz. Para llegar ahí no se bajó el reloj.

### La placa encontró lo que la simulación no vio (7 de diciembre)

Así se trata cada protección: **se ataca en hardware real, no solo en
simulación.** Cuando el hardware no coincide con la simulación, primero se
corrige la simulación.

{{< fig "noc-nhtiming.es.svg" "Seis compilaciones para devolver la lógica sin bloqueos a 255 MHz. La versión de 245 MHz pasó todas las simulaciones pero falló una prueba en placa; la más nueva, con la prueba de slaves bloqueados, cierra con +0.044 ns." >}}

1. **La primera versión con la lógica nueva pasó todas las simulaciones** y
   cumplió timing a 245 MHz. En la placa, la prueba de triple redundancia, que
   pone mala una de tres copias del estado de control en cada ciclo,
   **reportó errores.** Todas las demás pruebas pasaron, incluida una de una
   hora.
2. **La causa se encontró el mismo día:** en la lógica nueva, una copia mala
   podía seguir mala un ciclo más, así que dos de tres copias podían estar mal
   a la vez y la votación perdía. La simulación nunca había corrido esa prueba
   en ese camino.
3. **Se amplió la simulación hasta reproducir la placa,** y luego se corrigió
   el diseño: las tres copias siguen ahora el resultado votado. La misma
   simulación pasa con cinco semillas de tráfico distintas.
4. **La corrección costó timing,** y la siguiente versión lo recuperó con
   creces: **+0.036 ns a 255 MHz**, el mismo reloj que antes de existir la
   lógica sin bloqueos.
5. **En la placa a 255 MHz pasan todas las pruebas:** la de triple redundancia
   con 0 errores en 48 millones de ráfagas, y la de una hora con 405,476 nodos
   matados y ninguna palabra perdida.
6. **El 9 de diciembre la versión más nueva cerró con +0.044 ns** y pasó la
   nueva prueba en placa de slaves bloqueados: 36 de 36 casos.

## La red completa del A1, en simulación (5 × 5)

La red del chip es una malla de 5 × 5 con 25 nodos, **8 carriles de stream por
enlace y 92 carriles protegidos en 35 grupos.** Las unidades de datos miden
794 bits: 512 de datos más cabecera y chequeos.

| Escenario | Resultado |
|---|---|
| Tráfico limpio, 35 grupos de stream protegidos a la vez | Ninguna palabra reconstruida, ninguna perdida |
| Seis nodos de tránsito apagados uno a uno | 227,768 palabras, 14,039 reconstruidas, **0 perdidas** |
| Lo mismo con ECC y toda la triplicación | 231,216 palabras, 14,279 reconstruidas, **0 perdidas** |
| Dos nodos muertos a la vez, los 25 peores pares | **54 / 54 corridas pasan.** Solo se pierden palabras donde no queda ruta, **cada una contada, ninguna errónea**; con prioridad de búsqueda **68 % menos palabras perdidas** |

{{< fig "noc-a1plan.svg" "Plan de tráfico del Exxo A1 en la malla de 5 × 5, corrido en simulación con la red completa." >}}

En el plan del A1 de 25 nodos, en simulación RTL:

- **19 circuitos de flujo a la vez**, 57 carriles de datos, **7.73 Tb/s** de
  ancho de banda garantizado a 265 MHz, junto al plano de paquetes.
- **Un switch muerto a la vez** (seis switches distintos, cada uno muerto
  durante 800 ciclos): **65 de 66 carriles afectados vuelven al servicio**
  mientras el switch sigue muerto. El restante no tiene ningún camino libre en
  toda la malla. **Cero palabras perdidas**, y cada circuito vuelve a casa cuando
  el switch se recupera.
- Con la lógica de autorreparación endurecida y su estado interno corrompido en
  **cada ciclo de reloj en los 25 switches**, los resultados son **idénticos
  palabra por palabra** a la corrida sin corrupción.

{{< fig "noc-chipfail.svg" "Fallas ensayadas en la malla completa de 5 × 5 en simulación." >}}

## Hoja de ruta hacia una red en chip de producción

| Paso | Qué | Estado |
|---|---|---|
| P1a | Orden AXI4 por ID | **Hecho, en silicio** |
| P1b | Nunca bloquearse: DECERR, timeouts, cuarentena, slaves aislados | **Hecho, probado en silicio a 255 MHz** (36 de 36 casos); límite por transacción probado en simulación, versión para placa en curso |
| P1c | Firewall: control de acceso entre dominios de seguridad | **Validado en silicio** (v0.67) |
| P2 | Calidad de servicio, interrupciones y timbres como mensajes, operaciones atómicas, escrituras multicast | **En curso:** calidad de servicio en silicio con clases de prioridad (v0.71, 22 de diciembre), regulación de ancho de banda después; formato de paquete listo para los otros tres |
| P3 | Gestión dentro de banda: cada contador legible a través de la red, descubrimiento de topología, comandos a una hora global | Planeado |
| P4 | Rutas de paquetes alrededor de routers muertos | Planeado |

También por delante: verificaciones para cualquier duración donde hoy son
acotadas, un dispositivo más grande para llevar la red completa de 25 nodos al
hardware y una campaña de pruebas de radiación.

## Por qué importa una red en chip

En un sistema en chip moderno, el cómputo bruto rara vez es el cuello de
botella. **Mover datos sí lo es.** Un puerto Ethernet de 1.6 Tb/s, un enlace
PCIe Gen5 x16, un arreglo de IA y un front-end de RF necesitan intercambiar datos
al mismo tiempo, sin que uno frene a los demás, y sin que todo el chip falle
cuando una parte se comporta mal.

Para un chip pensado para misiones espaciales largas, ese último punto es
decisivo. En diez años en órbita o en el espacio profundo, partes de un chip
recibirán impactos de partículas energéticas. Un bit se invierte; un switch se
bloquea. En la Tierra, la misma confiabilidad importa en centros de datos,
telecomunicaciones y cualquier sistema que no se puede detener para repararlo.
**Una red que mantiene intactos sus datos y rodea sus propias fallas es lo que
permite que el resto del chip siga funcionando.**

## Qué es NOC_512

Dos redes en una, que comparten la misma malla de nodos:

| | Plano de paquetes | Plano de flujo |
|---|---|---|
| Lleva | Lecturas y escrituras de memoria entre dos bloques cualesquiera (AXI4) | Flujos continuos de alto ancho de banda: Ethernet, PCIe, IA, RF, convertidores |
| Cómo | Los paquetes encuentran su camino salto a salto | Carriles reservados de extremo a extremo: ancho de banda garantizado, latencia constante |
| Ancho | Datos de 512 bits, con protección | Carriles de 512 bits, 8 carriles por enlace en el A1 |

{{< fig "noc-planes.svg" "Una malla, dos planos. Conceptual." >}}

**Hecha para el chip A1:** una malla de 5 × 5 con 25 nodos que conecta cuatro
clústeres de procesadores (16 núcleos [RV128IMAC](/es/projects/rv128imac/)),
seis puertos del tejido FPGA, tres puertos PCIe y tres Ethernet (incluido el de
[1.6 Tb/s](/es/projects/eth-1t6/)), tres puertos del arreglo de IA, los
convertidores ADC y de RF, dos puertos de memoria externa
([DDRC_72](/es/projects/ddrc-72/)) y el nodo de arranque, criptografía y
periféricos lentos.

**Protegida en todos los niveles:**

- **Corrección de errores de extremo a extremo** en cada paquete: errores de un
  bit corregidos, errores de dos bits detectados.
- **Estado de control tolerante a fallos** en routers, enlaces, puentes y
  configuración: un estado interno corrompido en cada ciclo de reloj da
  exactamente el mismo resultado que una corrida sin fallos.
- **Memorias protegidas** dentro de los puentes.
- **Flujos protegidos:** un camino cortado o bits invertidos no cuestan datos.
- **Reenrutamiento automático** a rutas de respaldo preparadas, con regreso
  automático cuando el camino original vuelve a funcionar.
- **Autorreparación con búsqueda de rutas en hardware.** La malla encuentra
  sola el camino alrededor de un switch que falló: sin tabla, sin software.
- **Nuevo: orden AXI4 por ID,** y **un master nunca se queda esperando:** cada
  petición recibe exactamente una respuesta, pase lo que pase.
- **Dice la verdad cuando no puede con algo:** cada palabra perdida se cuenta y
  ninguna se entrega mal.

### Fallos a propósito, en silicio

{{< fig "noc-faults.svg" "Corridas anteriores de inyección de fallos en la placa FPGA mientras la red llevaba tráfico." >}}

## Cómo llegó la autorreparación al silicio (26–29 de noviembre)

El primer capítulo de la historia de NOC_512 en silicio, completo.

### 29 de noviembre: una segunda compilación, y una autorreparación que se protege a sí misma

**La lógica de autorreparación se reestructuró, se volvió a compilar y regresó
a la placa. Se comporta exactamente como la primera compilación:** el mismo
tiempo de reparación, las mismas estadísticas, cero pérdidas. Dos corridas
independientes de una hora con dos compilaciones distintas suman ya **más de
810,000 fallas de switch en silicio sin perder una sola palabra de datos.**

{{< fig "noc-builds.es.svg" "Dos corridas de una hora en silicio a 255 MHz con dos compilaciones distintas de la lógica de autorreparación. En silicio." >}}

Tiempos de reparación en la segunda compilación: 311,836 reparaciones en
0–150 ciclos de reloj, 12,846 en 151–200, **ninguna por encima de 200.** Sin
cola larga: el tiempo de reparación es prácticamente determinista.

#### Una lógica de autorreparación con triple redundancia propia

Hasta ahora solo el estado guardado de la lógica de autorreparación se
mantenía en tres copias votadas. **La nueva versión triplica todo:** lógica de
decisión, registros internos, votadores y salidas. Un fallo en cualquier punto
de una copia, transitorio o permanente, queda en minoría. Está verificada en
simulación en el chip completo de 25 nodos, sintetizada y comprobada
formalmente para comportarse exactamente igual que la versión de una sola copia
(16 ciclos de reloj de profundidad, con fallos inyectados a voluntad en su
estado guardado). En la simulación del chip completo, **con una copia
corrompida en cada ciclo de reloj en los 25 switches, los resultados fueron
idénticos palabra por palabra.**

{{< fig "noc-tmrcost.es.svg" "Costo en FPGA y velocidad de un switch de 8 carriles para cada versión de la lógica de autorreparación. Síntesis. En el A1 esto es silicio dedicado." >}}

| Versión de la lógica de autorreparación | LUT | Reloj máx. |
|---|---|---|
| Una sola copia | 16,400 | 301 MHz |
| Estado guardado en tres copias votadas, control a media tasa | 28,000 | 314 MHz |
| **Triple redundancia completa, control a media tasa** | **75,500** | **344 MHz** |

- **Control a media tasa:** la lógica de autorreparación decide cada dos ciclos
  de reloj mientras los datos siguen moviéndose a velocidad completa. Cuesta
  unos pocos ciclos de tiempo de reparación y compra margen de timing.
- **Unas 4.6 veces la lógica de una sola copia, y sin perder velocidad.** Está
  pensada para la variante tolerante a radiación del A1; la variante
  comercial puede usar una sola copia. Un solo diseño, seleccionable por
  variante.
- **La ruta de datos no se toca en ninguna versión:** las palabras de datos
  nunca pasan por la lógica de autorreparación.
- Las versiones con triple redundancia no caben en nuestra pequeña FPGA de
  evaluación junto con todo lo demás, así que **las corridas en silicio usan
  una sola copia.**

#### Tres líneas de evidencia que coinciden

1. **La simulación predijo 149 ciclos de reloj.**
2. **El silicio midió 149 ciclos de reloj**, y después 148–156 en más de
   810,000 reparaciones con dos compilaciones.
3. **La verificación formal no encontró ninguna violación:** un switch (nueve
   reglas de seguridad, 32 ciclos de profundidad con todos los tiempos de
   espera alcanzables, 24 con los reales) y una red completa de 2 × 2 (ningún
   lazo en 20 ciclos, 44 en la corrida larga; regreso completo a casa en 44
   ciclos, tras 27 h 41 min de solver). La alcanzabilidad de cada
   comportamiento se mostró por separado, así que las comprobaciones no están
   vacías.

### 28 de noviembre: la red completa, verificada formalmente

Las pruebas muestran qué pasa en los casos que uno intenta. **Una verificación
formal cubre todos los casos, hasta su profundidad.** El 28 de noviembre el verificador terminó la
red completa: una red de 2 × 2 con cuatro switches, con **cada configuración y
cada patrón de switches fallidos** abiertos al verificador.

{{< stats >}}
{{< stat "0" "formas de que los switches formen un lazo, en cualquier configuración y patrón de fallas" >}}
{{< stat "0" "formas de entregar los datos de un circuito al destino de otro circuito" >}}
{{< stat "20–44" "ciclos de reloj de profundidad en las verificaciones acotadas, con el regreso completo a casa verificado" >}}
{{< stat "27 h" "para la más larga de estas verificaciones" >}}
{{< /stats >}}

{{< fig "noc-formal-net.es.svg" "Verificación formal de la red completa de 2 × 2, terminada el 28 de noviembre de 2026. Verificaciones acotadas de 20 a 44 ciclos de reloj." >}}

Se verificó formalmente que la red **nunca forma un lazo**, **nunca entrega los datos de
un circuito al destino de otro circuito** y, al terminar las fallas, **vuelve
por completo a su configuración original.** Son verificaciones acotadas de 20
a 44 ciclos de reloj; las verificaciones para cualquier duración son el
siguiente paso.

### Qué cambió el 26 de noviembre de 2026

**En un día, la red que se repara sola pasó de la simulación al silicio y a la
verificación formal.**

{{< fig "noc-day.svg" "Un día: la simulación predijo 149 ciclos, el silicio midió 149 ciclos, una prueba de una hora lo confirmó 405,522 veces y un verificador de modelos no encontró forma de romperla." >}}

- **Primera corrida en silicio.** Un switch se desactivó a plena carga en la
  placa de prueba. La red restableció por sí sola el carril afectado en **149
  ciclos de reloj (0.58 µs)**, exactamente la cifra que predijo la simulación, y
  volvió a su configuración original cuando el switch regresó. Sin pérdida de
  datos.
- **Prueba de resistencia de una hora en silicio.** **405,522 fallas de switch**
  con tiempos aleatorios, cada reparación en **148 a 156 ciclos de reloj**. Más
  de **160 mil millones de palabras de datos, ninguna perdida ni dañada.**
- **Verificación formal.** Un verificador matemático de modelos exploró *cada
  secuencia de entrada posible* a un switch y **no encontró forma de romper
  ninguna de sus nueve reglas de seguridad** dentro de la profundidad
  comprobada.
- **Regresión del chip completo.** La red del A1 de 25 nodos en simulación da los
  mismos resultados que antes: cero palabras perdidas con un switch dañado.
- **Límites honestos.** La versión endurecida de la lógica de autorreparación no
  cabe en la pequeña FPGA de prueba junto con todo lo demás, así que en silicio
  corrió la versión básica. La versión endurecida está verificada en simulación
  y formalmente.

### El resultado principal: autorreparación, en silicio

#### La prueba

Una versión de 2 × 2 de NOC_512 funciona en una FPGA en nuestro laboratorio a **255 MHz**, con tráfico de memoria en el plano de paquetes y dos
circuitos de flujo en el plano de flujo, uno de ellos protegido. Un gancho de
prueba **mata el switch de flujo de un nodo**: deja de enviar cualquier cosa,
exactamente como un switch que ha fallado.

Nadie le dice a la red qué switch falló. Ningún software reacciona. No hay ruta
de respaldo preparada.

{{< fig "noc-heal-concept.svg" "Autorreparación en tres pasos: ruta normal, desvío encontrado por la propia malla, regreso automático. Dibujo conceptual." >}}

#### Qué pasa

{{< fig "noc-heal-withwithout.svg" "Sin autorreparación, el flujo sobrevive pero corre sin red de seguridad. Con ella, la red de seguridad vuelve en menos de un microsegundo." >}}

| | Sin autorreparación | Con autorreparación |
|---|---|---|
| El carril que pasa por el switch dañado | Sigue muerto mientras el switch esté muerto | **Vivo otra vez tras 148–156 ciclos de reloj (≈ 0.6 µs)** |
| Palabras de datos que la protección tiene que reconstruir | **191 millones por segundo** | **Ninguna** una vez que vuelve el carril |
| Palabras perdidas | 0 (la protección lo cubre) | **0** |
| Cuando el switch regresa | – | La red vuelve sola a su configuración original |

Sin autorreparación, el flujo sobrevive solo porque su protección reconstruye
cada palabra. Funciona, pero el flujo corre sin red de seguridad: un fallo más y
se pierden datos. **Con autorreparación, la red de seguridad se restablece en
menos de un microsegundo.**

#### Una hora, 405,522 fallas (primera compilación)

Un solo éxito demuestra que la idea funciona. Para demostrar que es confiable,
el switch se mató y se revivió una y otra vez durante una hora, con tiempos
aleatorios, de microsegundos a decenas de milisegundos, incluidas fallas que
llegan mientras la red todavía repara la anterior.

{{< fig "noc-heal-soak.svg" "La prueba de una hora en silicio a 255 MHz, cada contador revisado al final." >}}

| Prueba de una hora en silicio | |
|---|---|
| Fallas de switch | **405,522** |
| Reparaciones medidas | 324,687, **todas entre 148 y 156 ciclos de reloj** (media 148.8) |
| Fallas que llegaron mientras la reparación seguía activa | 80,835: el carril ni siquiera cayó |
| Regreso a la configuración original comprobado | 6,336 veces, 6,336 correctas |
| Palabras de datos del flujo | Más de **160 mil millones**, **ninguna perdida, ninguna dañada** |
| Tráfico de memoria en paralelo | **24.8 mil millones** de lotes de transacciones, **cero errores** |

#### Prácticamente determinista

{{< fig "noc-heal-time.svg" "Cuánto tiempo queda caído un carril tras morir su switch. Autorreparación medida en silicio; rutas de respaldo preparadas, de la simulación del chip completo." >}}

| Tiempo de reparación (ciclos de reloj) | Reparaciones |
|---|---|
| 0 – 150 | 311,774 |
| 151 – 200 | 12,913 |
| Más de 200 | **0** |

Una dispersión de ocho ciclos de reloj en cientos de miles de eventos, y sin cola
larga. Los mismos 149 ciclos se midieron en la simulación RTL antes de la
primera corrida en silicio: **el hardware hace exactamente lo que predijo el
modelo.**

#### Por qué esto es diferente

La mayoría de las redes tolerantes a fallos se reparan con ayuda: software que
nota la falla, tablas preparadas de antemano, un controlador que decide.
**NOC_512 no necesita nada de eso.**

{{< fig "noc-ideas.svg" "Cuatro cosas que la red no necesita para repararse." >}}

- **Sin software en el lazo.** La reparación termina antes de que un procesador
  siquiera hubiera notado una interrupción.
- **Sin tablas de rutas.** No hay que preparar nada de antemano para cada falla
  posible.
- **Sin controlador central.** No hay un bloque único cuya falla detendría la
  propia reparación.
- **Sin saber qué falló.** No hace falta decirle a la red qué switch se perdió.

#### Verificada formalmente, no solo probada

Las pruebas muestran qué pasa en los casos que uno intenta. **La verificación
formal revisa cada caso posible, hasta una profundidad indicada.** Un
verificador de modelos exploró cada secuencia de entrada posible a la lógica de
autorreparación de un switch (cualquier tráfico, cualquier comportamiento de los
vecinos, cualquier configuración) y no encontró forma de romper ninguna de sus
nueve reglas de seguridad dentro de esa profundidad.

{{< fig "noc-formal.svg" "Verificación formal de la lógica de autorreparación de un switch, por model checking dentro de las profundidades indicadas." >}}

- **Nueve reglas de seguridad, todas se cumplen** para cada secuencia de entrada:
  32 ciclos de reloj de profundidad con cada tiempo de espera alcanzable, 24 con
  los reales.
- **La versión endurecida se comporta exactamente igual que la básica**, con
  fallos inyectados a voluntad, comprobado a 16 ciclos de reloj de profundidad.
- **La red completa, hecho el 28 de noviembre:** en una red de 2 × 2, con cada
  configuración y cada patrón de switches fallidos abiertos al verificador, los
  switches nunca forman un lazo, nunca entregan los datos de un circuito al
  destino equivocado y siempre vuelven a casa (verificaciones acotadas de 20 a
  44 ciclos).

{{< detalle "Ciclos de reloj, no microsegundos: ¿qué significa para el chip?" >}}
La reparación toma unos 149 ciclos de reloj, sea cual sea el reloj. A 255 MHz en
la FPGA son 0.58 µs; con los relojes de clase gigahercio de un chip dedicado
sería una fracción de eso. En el sistema de prueba de 2 × 2, la lógica de
autorreparación de los cuatro nodos ocupa unos 10,300 LUT, cerca del 9 % del
sistema de prueba. Su versión endurecida está verificada en simulación; no cabe
en este dispositivo pequeño junto con todo lo demás y espera uno más grande.
{{< /detalle >}}

## Cómo llegamos aquí

| Etapa | Resultado |
|---|---|
| Router de paquetes, 512 bits | ~409 MHz fuera de contexto en la FPGA del prototipo |
| Plano de flujo | Techo de ~583 MHz fuera de contexto |
| Primer silicio, 2 × 2 | Pasó a **250 MHz**, después a **350** y **375 MHz**; pruebas de una hora con cero errores |
| Corrección de errores de extremo a extremo | Silicio a **375 MHz**: autoprueba, errores inyectados corregidos, prueba de una hora, cero errores |
| Estado de control tolerante a fallos | Silicio a **285–300 MHz**, con el estado interno corrompido en cada ciclo de reloj: cero errores |
| Circuitos de flujo protegidos | Silicio a **275 MHz**: un camino muerto o bits invertidos no cuestan datos |
| Memorias de puente protegidas | Silicio a **275 MHz** |
| Reenrutamiento automático con regreso | Silicio a **265 MHz**: ninguna palabra perdida al pasar a la ruta de respaldo y volver |
| Unidades de datos más anchas para el chip de 25 nodos | Silicio a **265 MHz**, prueba de una hora, cero errores |
| Plan del A1 de 25 nodos | Plan de circuitos completo en simulación, 7.73 Tb/s garantizados |
| **Autorreparación** | Simulación en el chip completo, después **silicio a 255 MHz con dos compilaciones: más de 810,000 fallas reparadas en ≈ 0.6 µs, sin perder datos** |
| **Verificación formal** | Lógica de autorreparación de un switch: nueve reglas de seguridad se cumplen para cada secuencia de entrada dentro de la profundidad comprobada; versión endurecida equivalente bajo inyección de fallos; **red completa de 2 × 2: sin lazos, sin entregas equivocadas, regreso completo a casa** |
| **Lógica de autorreparación con triple redundancia completa** | Simulación en el chip completo de 25 nodos, síntesis a **344 MHz**, equivalencia formal con una sola copia |
| **Todas las protecciones más búsqueda de rutas en hardware y orden AXI4** | Silicio a **255 MHz** tras cinco compilaciones de trabajo de timing: **≈ 289 mil millones de ráfagas AXI4 y 161 mil millones de paquetes de stream en una hora, 405,476 nodos matados, cero errores** |
| **Control del router demostrado formalmente** | Cuatro propiedades, sin límite de profundidad, demostradas de nuevo en 77 s |
| **Nunca bloquearse** | DECERR, timeouts, cuarentena y slaves aislados **probados en silicio**: 36 de 36 casos de slave bloqueado aislados en cerca de 1 ms, ningún master esperando, cero errores tras la recuperación |

Cada paso siguió la misma regla: **simularlo, llevarlo a silicio, correrlo una
hora y publicar el número.** Lo que todavía no cabe en nuestra placa se etiqueta
como simulación, no como resultado.

## Qué es esto y qué todavía no es

| | Estado |
|---|---|
| Todas las protecciones con búsqueda de rutas en hardware y orden AXI4, 2 × 2, 255 MHz | **Medido en silicio** (una hora, cero errores) |
| Control del router de paquetes (cuatro propiedades) | **Demostrado formalmente, sin límite de profundidad** |
| Protecciones para nunca bloquearse (DECERR, aislamiento, cuarentena) | **Probadas en silicio** (36 de 36 casos); límite por transacción en simulación, versión para placa en curso |
| Plano de paquetes con todas sus protecciones, protección de flujos, reenrutamiento automático | **Medido en silicio** |
| Autorreparación del plano de flujo, red de 2 × 2 con un desvío posible | **Medido en silicio** |
| Lógica de autorreparación de un switch, básica y endurecida | **Verificada formalmente** dentro de la profundidad comprobada (32 / 24 ciclos; versión endurecida, 16 ciclos con inyección arbitraria de fallos) |
| Red del A1 de 25 nodos, dos fallas simultáneas, lógica de autorreparación endurecida | Simulación y síntesis |
| Red completa (2 × 2): sin lazos, sin datos al destino equivocado, regreso completo a casa tras las fallas | **Verificada formalmente** (verificaciones acotadas de 20 a 44 ciclos de reloj) |
| Lógica de autorreparación con triple redundancia completa | Simulación en el chip completo, síntesis (344 MHz), **comprobada formalmente** como equivalente a una sola copia (16 ciclos) |
| v0.67: ECC de router, firewall, interfaces más rápidas, 2 × 2, 250 MHz | **Medido en silicio** (una hora, cero errores, cero rutas de timing fallidas) |
| v0.69.1: paquete de 808 bits listo para P2, 2 × 2, 250 MHz | **Medido en silicio** (una hora, cero errores, cero rutas de timing fallidas, contador de errores de memoria del router en cero) |
| v0.71: calidad de servicio, 2 × 2, 250 MHz | **Medido en silicio** (una hora con un maestro urgente, cero errores, cero rutas de timing fallidas, todas las pruebas anteriores superadas otra vez); ganancia de latencia con contención fuerte medida en simulación |
| Opción de triple redundancia completa por familia de bloques | Simulación |
| Pruebas de radiación | Aún no realizadas. La inyección de fallos muestra tolerancia a los fallos que inyectamos, nada más. **No se afirma ninguna calificación contra radiación** |
| Implementación ASIC | Parte del programa del chip HERCOSS Exxo A1 |

## En el Exxo A1

NOC_512 es la columna vertebral del [HERCOSS Exxo A1](/es/projects/hercoss-exxo-a1/):
une los dieciséis núcleos RV128IMAC, el tejido FPGA, los motores de IA y de
control de actitud, la memoria y toda la E/S. El A1 comercial puede correr la red
con una protección más ligera; el A1 tolerante a radiación la usa
completa.

*Todas las cifras vienen de nuestras propias corridas. Las cifras en silicio son
de un prototipo FPGA, no del chip
final.*

¿Le interesa el HERCOSS Exxo A1 o NOC_512?
[adrian@hercoss.com](mailto:adrian@hercoss.com) ·
[Invertir en Hercoss →](/es/invest/)
