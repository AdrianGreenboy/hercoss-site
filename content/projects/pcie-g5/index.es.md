---
title: "PCIE_G5: PCIe Gen5 para el espacio, un enlace que se repara solo, un dispositivo que se cura solo"
layout: article
weight: 8
estado: "En desarrollo — función PCIe completa en silicio a 4 × 16 Gb/s, perfilada y afinada en el chip: 137.9 mil millones de palabras comprobadas, 0 erróneas (6 dic 2026)"
hidecover: true
seotitle: "PCIE_G5: IP de controlador PCI Express Gen1–Gen5 europeo para el espacio — Hercoss"
summary: "El controlador PCI Express propio de Hercoss para el HERCOSS Exxo A1, escrito desde cero en VHDL-2008: las cinco velocidades de 2.5 a 32 GT/s, de 1 a 16 carriles, COTS y endurecido contra radiación desde el mismo código. Ocho días después de la primera línea de código, toda la pila corrió en silicio real como una función PCI Express que funciona. El día diez el núcleo midió su propio pipeline en el chip, Hercoss quitó el cuello de botella que encontró y el rendimiento subió un 40 %. Después, en diez minutos, comprobó 137.9 mil millones de palabras de datos sin una sola errónea, con seis funciones de fiabilidad que PCIe estándar no tiene, todas medidas en la placa."
datos:
  - "Diseñado para PCIe Gen1 a Gen5 · 2.5 a 32 GT/s"
  - "1 a 16 carriles · COTS y endurecido"
  - "Función PCIe que funciona en silicio, 4 × 16 Gb/s"
  - "+40 % midiendo su propio pipeline en silicio"
  - "137.9 mil millones de palabras, 0 erróneas"
  - "2,111,789 interrupciones MSI, 0 erróneas"
  - "6 funciones de fiabilidad, medidas en silicio"
  - "214 / 214 corridas de simulación pasan"
---

{{< stats >}}
{{< stat "8 días" "de la primera línea de código a una función PCI Express que funciona en silicio real" >}}
{{< stat "+40 %" "de rendimiento el día diez, después de que el núcleo midió su propio pipeline en el chip: de 656.6 a 918.9 MB/s de datos escritos, leídos y comprobados por el host de prueba (cifra del diseño de prueba, no la velocidad del enlace)" >}}
{{< stat "137,900 M" "palabras de 32 bits (137.9 mil millones) escritas, leídas y comprobadas en diez minutos: cero erróneas" >}}
{{< stat "6" "funciones de fiabilidad que PCIe estándar no tiene, todas medidas en la placa" >}}
{{< /stats >}}

{{< aviso "Análisis de patente en curso" >}}
Las funciones innovadoras de PCIE_G5 están en análisis de patente. Esta página
dice qué hacen y qué se midió, nunca cómo funcionan.
{{< /aviso >}}

## Nuevo, 6 de diciembre: el núcleo se midió a sí mismo y es 40 % más rápido

**Ocho días de la primera línea de código a un dispositivo PCI Express que
funciona en silicio real, con seis funciones de fiabilidad que PCIe estándar no
tiene, todas medidas en la placa. Dos días después el núcleo perfiló su propio
pipeline en el chip, y esa medición dio un 40 % más de rendimiento.**

- **Un perfilador integrado en el diseño de prueba** muestra, ciclo a ciclo,
  qué etapa del pipeline de transacciones trabaja, espera o está ociosa.
- **Encontró el cuello de botella real, y un rediseño del lado de recepción lo
  quitó:** de 656.6 a 918.9 MB/s de datos comprobados, cada paso medido en
  silicio.
- **Se probó en silicio duplicar todos los buffers: se midió, no aportó nada y
  se revirtió.** El área de silicio se decide con datos.
- **Una nueva prueba de diez minutos comprobó 137.9 mil millones de palabras sin
  un solo error.**

> Cada paso medido en silicio: **rendimiento × 3.5 en dos días, con 137.9 mil
> millones de palabras comprobadas y cero errores.**

## Por qué construimos el nuestro

**PCIe es la forma en que un chip habla con almacenamiento, aceleradores,
tarjetas de red y otros procesadores.** Un puerto Gen5 x16 lleva unos **504 Gb/s
de carga útil en cada sentido.**

- **Sin licencia por chip.** Cada Exxo A1 lleva tres de estos puertos sin
  volver a pagarlos.
- **Control total de la versión endurecida contra radiación.** Un controlador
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
del mismo código: una comercial (COTS) y otra endurecida contra radiación para
el espacio. El plan del Exxo A1 tiene **tres puertos PCIe Gen5 x16.**

El desarrollo empezó el 27 de noviembre de 2026. **El primer día la capa física
corrió una hora sin errores en transceptores reales. Al quinto día la capa de
enlace de datos estaba completa en silicio. Al octavo día toda la pila corrió
en la placa como una función PCI Express que funciona. El día diez ya había perfilado su propio pipeline en silicio, y el
rendimiento subió un 40 %.** La subida de 2.5 GT/s a
32 GT/s, con negociación de velocidad y ecualización, está demostrada en
simulación.

{{< fig "pcie-a1.es.svg" "Dónde va PCIE_G5 en el HERCOSS Exxo A1: tres puertos Gen5 x16 entre la red de 512 bits del chip y el mundo exterior. Plan." >}}

## De la primera línea a un dispositivo que funciona en ocho días, +40 % el día diez

{{< fig "pcie-timeline.es.svg" "Cada paso medido en la placa, de la capa física el 27 de noviembre a una función PCI Express que funciona el 4 de diciembre, perfilada y rediseñada el 6 de diciembre." >}}

Cada paso de esta línea de tiempo se **midió en silicio real,** en la misma
placa, antes de empezar el siguiente: **27 nov** capa física → **1 dic** capa de
enlace de datos → **2 dic** control de flujo → **3 dic** capa de transacciones →
**4 dic** función PCIe completa → **6 dic** perfilado y rediseñado,
**918.9 MB/s.**

## Un chip que se mide a sí mismo

{{< fig "pcie-profile.es.svg" "El método de ingeniería, en silicio: encontrar el límite real, medir lo que no ayuda, quitar el límite y volver a medir. Cifras del diseño de prueba. Análisis de patente en curso." >}}

1. **Un núcleo PCIe que se mide a sí mismo.** El diseño de prueba tiene un
   perfilador integrado para el pipeline de transacciones. En cada entrega
   entre los bloques del pipeline cuenta, en silicio, cuántas veces los datos
   avanzaron, esperaron o no llegaron, y mide cuánto tarda una lectura. **Corre
   a toda velocidad mientras cada palabra de datos se sigue comprobando.** Los
   límites del diseño se miden en el chip, no se adivinan en simulación: **el
   primer perfil desmintió dos suposiciones razonables, que más buffer y un
   completer más rápido ayudarían, y señaló el límite real.** *En silicio,
   5 de diciembre de 2026.* Análisis de patente en curso.
2. **Lado de recepción rediseñado a partir de la medición: +40 %.** El lado de
   recepción ahora atiende las peticiones y las respuestas del lado del
   dispositivo en paralelo, respetando todas las reglas de orden de PCI
   Express. *En silicio, misma placa, misma prueba:* **el rendimiento subió de
   656.6 a 918.9 MB/s; el tiempo promedio de lectura bajó un 41 % (de 566 a 336
   ciclos de reloj); en diez minutos se comprobaron 137.9 mil millones de
   palabras con 0 erróneas.** *6 de diciembre de 2026.* Análisis de patente en
   curso.
3. **Área de silicio decidida por medición.** Se duplicó cada buffer de la capa
   de transacciones y se midió el rendimiento en silicio buffer por buffer:
   **38 puntos de medición, cada palabra comprobada. Duplicar no aportó nada
   (639 contra 656.6 MB/s), así que se quedan los buffers pequeños.** La decisión
   ahorra memoria de bloque en el chip, y con ello área y energía. La misma
   medición muestra el único buffer que quizá aún valga la pena agrandar, y eso
   es lo próximo que se mide. *En silicio, 5 de diciembre de 2026.* Análisis de
   patente en curso.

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

{{< fig "pcie-survive.es.svg" "Seis funciones de fiabilidad, cada una con su resultado en silicio. Análisis de patente en curso." >}}

4. **Configuración que se cura sola.** Todo lo que el software escribe en la
   configuración del dispositivo, su dirección en el bus, sus bits de comando,
   sus ajustes de interrupción y su estado de error, está protegido y se revisa
   continuamente. **Un bit volteado se corrige en el siguiente ciclo y nunca se
   ve desde fuera.** Con dos bits volteados el dispositivo no responde en una
   dirección equivocada: pasa a un estado seguro que el software reconoce.
   *En silicio: 2 de 2 perturbaciones simples inyectadas curadas; una doble llevó
   al dispositivo a su estado seguro.* Análisis de patente en curso.
5. **Un dispositivo que se configura de nuevo sin reiniciar.** Cuando la
   configuración no se pudo curar, el host de prueba vio "unsupported request",
   dejó terminar las peticiones en curso, volvió a enumerar el dispositivo y
   retomó el tráfico. *En silicio: el tráfico volvió con 0 palabras erróneas
   (52.4 millones de palabras comprobadas después del evento en una corrida).*
   Es lo que debería hacer un driver bien escrito; **Hercoss hace segura la parte
   del dispositivo: nunca se encuentra en una dirección equivocada.** Análisis de
   patente en curso.
6. **Un completer que responde por una aplicación colgada.** Normalmente, una
   lectura que la aplicación detrás del puerto nunca responde se convierte en un
   timeout en el otro extremo tras decenas de milisegundos, y después en un
   asunto del software. **PCIE_G5 la responde él mismo con un error limpio tras
   un tiempo fijo y descarta los datos tardíos.** *En silicio: exactamente una
   completion de error enviada y vista por cada bloqueo inyectado.* Análisis de
   patente en curso.
7. **Poison en lugar de silencio.** Cuando la memoria del propio dispositivo
   detecta un byte malo al responder una lectura, la respuesta se envía marcada
   como "envenenada", para que el receptor sepa que los datos son malos. **Nunca
   se entregan datos erróneos como buenos.** *En silicio: 1 error de memoria
   inyectado, 1 respuesta envenenada, enviada y reconocida.* Análisis de patente
   en curso.
8. **Contadores de control de flujo que se reparan solos.** Los contadores se
   revisan entre sí con el enlace en marcha, y ahora la revisión también los
   repara. *En silicio, con la peor perturbación posible en un contador:* **con
   la reparación, una revisión falló, se hizo una reparación y el tráfico
   siguió; sin ella, esa clase de tráfico se detuvo para siempre y nada en el
   estándar lo reportó.** En 600 segundos de tráfico completo pasaron 214,575
   revisiones. Análisis de patente en curso.
9. **Completions que nunca esperan.** Antes de enviar una petición de lectura,
   el requester se asegura de que la respuesta tendrá sitio, así que las
   respuestas nunca tienen que esperar permiso del otro extremo y nunca pueden
   quedarse sin sitio. *En silicio:* **los ciclos en que las respuestas
   esperaban créditos bajaron de 219 millones a 43,092 en la misma prueba.** El
   rendimiento subió, y en diez minutos ni una respuesta se perdió, se descartó
   ni llegó tarde. Análisis de patente en curso.

Cada función de fiabilidad también se comprobó al revés: **las pruebas se
corrieron contra una copia rota a propósito de la función y tenían que fallar.**
Y **un bloqueo mutuo encontrado en simulación nunca llegó al silicio.**

## Diez minutos, 137.9 mil millones de palabras, cero erróneas

{{< fig "pcie-enum.es.svg" "En silicio: un host de prueba dentro de la FPGA encuentra, configura y usa la función PCIE_G5 por el enlace x4 real, como lo haría el driver de un computador." >}}

Placa: Trenz TE0950 con una AMD Versal xcve2302. Cuatro carriles a
16.0000 Gb/s, con los transceptores en loopback interno, así que el núcleo habla
consigo mismo. Un host de prueba dentro de la FPGA hace lo que hace el driver de
un computador: **encuentra el dispositivo, mide y coloca su ventana de memoria,
recorre la lista de capacidades, compara la velocidad y el ancho reportados (x4,
16 GT/s) con el enlace real, programa la interrupción MSI y luego escribe y lee
la memoria del dispositivo sin parar, comprobando cada palabra.**

{{< fig "pcie-endure.es.svg" "La prueba de diez minutos de la función PCIe completa en silicio, última versión, 6 de diciembre de 2026." >}}

**Prueba de diez minutos, 6 de diciembre de 2026, última versión. Todas las
cifras en silicio:**

- **137,857,622,131 palabras de 32 bits escritas, leídas y comprobadas:
  0 erróneas.**
- 8,376,159,019 escrituras y 2,106,709,136 lecturas, **todas respondidas bien.**
- **2,111,789 interrupciones MSI enviadas y comprobadas, 0 erróneas.**
- Ninguna respuesta de error, ningún timeout, ninguna respuesta perdida.
- 214,575 revisiones de contadores de control de flujo superadas.
- **Tasa de error de bit por debajo de 7.81 × 10⁻¹⁴** (95 % de confianza).

La misma prueba el 4 de diciembre, antes del rediseño, comprobó 98.5 mil
millones de palabras, también con 0 erróneas.

**Autoprueba con fallos inyectados, cada uno visto exactamente una vez:** 1 byte
de memoria malo → 1 respuesta envenenada; 1 lectura colgada → 1 respuesta de
error limpia del watchdog; 2 perturbaciones simples de configuración → 2
curadas; 1 perturbación doble → estado seguro → el host volvió a configurar el
dispositivo → tráfico de vuelta con 0 palabras erróneas.

## Rendimiento, con su contexto

{{< fig "pcie-thru.es.svg" "Datos escritos, leídos y comprobados por el host de prueba en silicio, del 4 al 6 de diciembre de 2026. Cifra del diseño de prueba, no la velocidad del enlace: vea el texto." >}}

| Cuándo | MB/s | Qué cambió |
|---|---|---|
| 4 dic | 262 | Primera pila completa |
| 4 dic | 624 | El mismo día |
| 4 dic | 656.6 | Las respuestas nunca esperan créditos |
| 6 dic | **918.9** | **Lado de recepción rediseñado a partir del perfil en silicio** |

**Eso es × 3.5 en dos días, cada paso medido en la placa.**

Esta **no es la velocidad del enlace del núcleo.** La cifra cuenta cada palabra
una vez, aunque cruza el enlace dos veces (escrita y luego leída); cada palabra
se comprueba; y el diseño de prueba corre a velocidad Gen4 con cuatro carriles y
un host de prueba sencillo a propósito. **En la misma placa el enlace llevó
55.4 Gb/s de carga útil comprobada.**

**Cómo se encontró el 40 %:** el perfilador mostró una etapa del lado de
recepción ocupada cerca del 92 % del tiempo, mientras todo a su alrededor
esperaba. Un tiempo de lectura largo (8 µs en una medición) era el síntoma
visible. **Después del rediseño, una lectura tarda 2.7 µs en promedio a plena
carga.**

**Los siguientes límites también están medidos:** un buffer que aún vale la pena
probar más grande, la entrada de peticiones del lado del dispositivo y el propio
host de prueba.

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
    estándar. Análisis de patente en curso.
11. **Dos capas de protección, medidas una contra otra.** La retransmisión del
    estándar funciona en silicio. Con la reparación de Hercoss debajo, las mismas
    fallas no causan ninguna retransmisión. Análisis de patente en curso.
12. **Un carril que se repara solo.** Dos tipos de perturbación del receptor que
    normalmente obligan a reentrenar todo el enlace los repara el propio carril.
    *En silicio: unos 4 y 7 µs de interrupción solo en ese carril, y el enlace
    nunca salió del modo de datos.* Análisis de patente en curso.
13. **Un enlace que sobrevive a un carril muerto.** Uno de cuatro carriles
    apagado con tráfico: el enlace volvió en dos carriles a los 25 ms sin
    reiniciar el entrenamiento. *En silicio.* Análisis de patente en curso.
14. **Un solo reloj de 2.5 a 32 GT/s; una ecualización que se adapta a
    cualquier transceptor; carriles que se vuelven a alinear solos.** *En
    simulación.* Análisis de patente en curso.
15. **COTS y endurecido contra radiación desde el mismo código.** Las funciones
    de endurecimiento son interruptores en el mismo código, no un segundo
    diseño.

*Planeado, aún sin escribir:* retirar un carril dañado sin ninguna
interrupción, monitoreo de salud por carril, y lecturas que el núcleo repite
solo cuando se pierde una respuesta.

{{< fig "pcie-upset.es.svg" "La intención, lado a lado. Izquierda: un enlace estándar se detiene en todos los carriles. Derecha: PCIE_G5 repara en el lugar el carril golpeado mientras los demás siguen, como se midió en silicio. Concepto, no a escala." >}}

### Primer silicio, 27 de noviembre: una hora, cero errores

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

{{< fig "pcie-t16.es.svg" "La capa física completa con entrenamiento y ecualización a 16 carriles en la AMD Versal xcve2302-1LP, fuera de contexto." >}}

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

{{< fig "pcie-status.es.svg" "Cada parte de PCIE_G5 y su estado al 6 dic 2026, con el tipo de evidencia de cada una." >}}

| Parte | Estado al 6 dic 2026 | Evidencia |
|---|---|---|
| Capa física 8 / 16 / 32 GT/s, 1–16 carriles | Escrita | **En silicio** a 4 × 16 Gb/s; todas las velocidades y anchos en simulación |
| Capa física 2.5 / 5 GT/s; negociación de velocidad; ecualización | Escrita | En simulación |
| Entrenamiento del enlace (sube solo, ancho, recuperación) | Escrito | **En silicio** |
| Capa de enlace de datos: tramas, checksum, acuse, retransmisión, control de flujo | Escrita | **En silicio**: una hora, 170 mil millones de paquetes, ninguno perdido ni repetido |
| Reparación de un carril sin retransmisión (modo Hercoss) | Escrita | **En silicio** |
| Capa de transacciones: cabeceras reales, buffers por clase de tráfico, reglas de orden, checksum de extremo a extremo (ECRC) | Escrita | **En silicio**: 9.27 mil millones de paquetes en 600 s, todos en orden; 9.23 mil millones con checksum de extremo a extremo, ninguno erróneo |
| Contadores de control de flujo que se reparan solos (Hercoss) | Escritos | **En silicio** |
| Espacio de configuración con lista de capacidades (gestión de energía, MSI, PCI Express) y registros que se curan solos | Escrito | **En silicio** |
| Completer (responde lecturas y escrituras por la aplicación, watchdog, poison) | Escrito | **En silicio** |
| Requester (envía lecturas y escrituras, comprueba cada respuesta, nunca espera créditos de completion) | Escrito | **En silicio** |
| Interrupciones MSI | Escritas | **En silicio**: 2,111,789 idas y vueltas en 600 s, ninguna errónea |
| Perfilador del pipeline y barrido de buffers (diseño de prueba) | Escrito | **En silicio** |
| Lado de recepción que atiende peticiones y respuestas en paralelo | Escrito | **En silicio**: +40 % de rendimiento |
| Verificación | 214 corridas de simulación automatizadas | Todas pasan |
| Más funciones, espacio de direcciones de 64 bits, reporte extendido de errores, MSI-X | Sin empezar | |
| Prueba contra un dispositivo PCIe comercial | Hito posterior | Necesita otra placa |

**Tamaño y ritmo:** empezó el 27 de noviembre de 2026. El 6 de diciembre:
unas 11,400 líneas de VHDL-2008 en 47 archivos de diseño, unas 9,300 líneas de
bancos de prueba, unas 3,300 líneas de diseño de prueba en la placa y un
programa de prueba de 1,700 líneas para el procesador de la placa. **214
corridas de simulación automatizadas, todas pasan.** Cubren de 1 a 16 carriles
y las cinco velocidades, e inyectan fallos en cada capa: errores de bit y
palabras perdidas en la línea; perturbaciones en contadores, registros de
control y registros de configuración; una aplicación colgada; memoria mala.

## Timing

{{< fig "pcie-timing.es.svg" "Timing de la capa física en la AMD Versal xcve2302-1LP, fuera de contexto. En esta arquitectura Gen5 necesita unos 246 MHz y Gen4 unos 123 MHz." >}}

En la AMD Versal xcve2302-1LP; **Gen5 necesita unos 246 MHz en esta
arquitectura.**

- **Capa física:** 4 carriles a 265 MHz, **16 carriles a 250 MHz.**
- **Capa de enlace de datos:** 4 carriles a 261 MHz, **16 carriles a 255 MHz.**
- **Capa de transacciones,** envío y recepción con checksum de extremo a
  extremo: ambas por encima de 250 MHz.
- **Requester con su reserva de respuestas:** 250.5 MHz.
- **Lado de recepción después del rediseño,** con checksum de extremo a extremo
  y los buffers del producto: **250.9 MHz.**

## Límites, con honestidad

- **En silicio hasta ahora: 4 carriles a 16 Gb/s, el núcleo contra sí mismo**
  por el loopback interno de los transceptores. Sin conector, sin cable, sin
  dispositivos de otro fabricante. Ambos extremos de cada prueba son PCIE_G5.
- **Diseñado para PCI Express de Gen1 a Gen5; las pruebas de compatibilidad con
  dispositivos comerciales son un hito posterior.** Entre dos puertos PCIE_G5
  está demostrado.
- **Una función, una ventana de memoria de direcciones de 32 bits, un vector
  MSI,** sin MSI-X y sin reporte extendido de errores todavía.
- **El rendimiento en la placa es el de un diseño de prueba,** no la velocidad
  del producto. **Gen5 y 16 carriles están demostrados solo en simulación y en
  timing.** La placa disponible hoy está limitada a cuatro carriles a velocidad
  Gen4.
- **En silicio, todos los fallos los inyectó el diseño de prueba;** no se ha
  hecho ninguna prueba de radiación.
- **Arranque a 2.5 GT/s, cambio de velocidad y ecualización: solo en
  simulación.**
- **Las funciones exclusivas de Hercoss** (reparación de un carril, la revisión
  de contadores) funcionan entre puertos Hercoss y están apagadas hacia otros
  dispositivos.
- **Los retimers** en el camino todavía no están soportados.

## Hoja de ruta

1. **Hecho, 27–30 nov 2026:** capa física en silicio, completa en simulación
   (las cinco velocidades), timing cerrado a 16 carriles.
2. **Hecho, 30 nov – 2 dic 2026:** capa de enlace de datos en silicio:
   reparación de un carril, retransmisión, control de flujo, revisión de
   contadores.
3. **Hecho, 2–4 dic 2026:** capa de transacciones en silicio: paquetes reales,
   orden, checksum de extremo a extremo, contadores que se reparan solos,
   espacio de configuración con lista de capacidades y registros que se curan
   solos, requester, completer, MSI. **Una función PCIe que funciona, 98.5 mil
   millones de palabras comprobadas sin error.**
4. **Hecho, 5–6 dic 2026:** el pipeline perfilado en silicio, el área fijada por
   medición, el lado de recepción rediseñado: **+40 %.**
5. **Siguiente:** endurecimiento para producción de la ruta de envío, la entrada
   de peticiones del lado del dispositivo, energía (apagar la lógica ociosa y
   medir la energía por byte en la placa) y lecturas que el núcleo repite solo
   cuando se pierde una respuesta.
6. **Capa de transacciones sobre la red de 512 bits del chip
   ([NOC_512](/es/projects/noc-512/));** Root Complex y Endpoint en un solo
   núcleo; direcciones de 64 bits, MSI-X, reporte extendido de errores.
7. **Más funciones contra radiación:** retirar un carril dañado sin tirar el
   enlace, monitoreo de salud por carril, reenlace rápido tras una
   perturbación.
8. **Membresía en PCI-SIG y especificación;** pruebas contra dispositivos
   comerciales en una placa con conector PCIe.
9. **Gen5 y 16 carriles en una placa FPGA más grande,** luego silicio del
   [Exxo A1](/es/projects/hercoss-exxo-a1/).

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
