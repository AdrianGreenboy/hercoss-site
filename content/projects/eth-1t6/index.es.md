---
build:
  publishResources: false
title: "ETH_1T6 — Ethernet de 1.6 Tb/s: más de un billón de tramas sin un solo error"
layout: article
weight: 6
estado: "22 dic 2026: el codificador de línea descansa con el enlace en silicio, 0 cargas de registro en 60 millones de ciclos en reposo por sentido y 27 % de cargas omitidas a carga completa, 0 errores · 71 corridas de prueba automáticas · 21 dic 2026 (b): señalización de reposo de bajo consumo Energy Efficient Ethernet validada en silicio, 0 errores de codificación, 43.4 millones de tramas al salir de él con 0 errores, 50 de 50 entradas · 21 dic 2026: diez minutos con las separaciones mínimas en silicio, 23 de cada 24 tramas justo detrás de la anterior, 54.8 mil millones de tramas, 0 errores: más de un billón de tramas sin error en silicio en total · ambas direcciones comprobadas contra referencias independientes en simulación · 20 dic 2026: recibe las separaciones más cortas que puede llevar una línea, en silicio (27.3 millones de tramas, 0 errores) · 18 dic: dos pruebas más de una hora en silicio, 317,300 millones de tramas cada una, 0 malas: más de 940 mil millones de tramas sin un error · la separación estándar de 12 bytes entre tramas en silicio, 44.1 millones de tramas, 0 errores, 1.45 % más tramas · 16 dic: retirada de etiquetas VLAN, un enlace que se audita a sí mismo y relleno automático (81.5 millones de tramas etiquetadas, 0 errores; 15 de 15 contadores iguales en 43.4 millones de tramas; 28.6 millones de tramas cortas, 0 errores) · 15 dic: autocomprobación de bajo consumo, 16,000 celdas lógicas menos · 312,800 millones de tramas por hora, ninguna mala · reloj de hardware de 15 fs · ancho de 1.6 Tb/s verificado en simulación"
hidecover: true
seotitle: "ETH_1T6: núcleo IP Ethernet 1.6 Tb/s con MAC, PCS, RS-FEC y tiempo de precisión IEEE 1588 — Hercoss"
summary: "Un núcleo Ethernet de 1.6 Tb/s que ya ha corrido más de un billón de tramas en silicio sin un solo error. ETH_1T6 es el motor Ethernet propio de Hercoss para el HERCOSS Exxo A1: las capas MAC, PCS y de corrección de errores de un puerto de 1.6 terabits por segundo, diseñado desde una hoja en blanco. En nuestro laboratorio pasó pruebas de una hora a carga completa sin ninguna trama mala, junto con sincronización de tiempo IEEE 1588 hecha por completo en hardware, y su lógica solo conmuta cuando fluye tráfico."
datos:
  - "Más de un billón de tramas en silicio en cuatro pruebas (tres de una hora y una de diez minutos con separaciones mínimas), 0 malas"
  - "Reloj de hardware con resolución de 15 fs, hora del día enganchada hasta el último bit"
  - "Marcas de tiempo de un paso y Sync de grandmaster a velocidad de línea"
  - "Hora de salida conocida antes de construir la trama: 0 fallos"
  - "Un diseño: 200G, 400G, 800G, 1.6T"
  - "Autocomprobación de su propia salida en silicio: 0 malas, 16,000 celdas lógicas menos"
  - "Enlace que se audita solo, en silicio: 15 de 15 contadores iguales en 43.4 M tramas"
  - "Etiquetas VLAN retiradas en recepción, en silicio: 81.5 M tramas, 0 errores"
  - "Separación estándar de 12 bytes en silicio: 44.1 M tramas, 0 errores"
  - "Recibe las separaciones más cortas de la línea, en silicio (20 dic)"
  - "Diez minutos con 23 de 24 tramas pegadas, en silicio: 54.8 mil M de tramas, 0 errores (21 dic)"
  - "Ambas direcciones comprobadas contra referencias independientes (simulación)"
  - "Señalización Energy Efficient Ethernet en silicio: 0 errores de codificación, 50 / 50 entradas (21 dic)"
  - "Codificación de línea que descansa con el enlace, en silicio: 0 cargas de registro en reposo (22 dic)"
  - "71 corridas de prueba automáticas"
---

{{< stats >}}
{{< stat "1 billón+" "de tramas sin un solo error en silicio a carga completa, en total: 312,800 millones el 12 de diciembre, 317,300 millones dos veces el 18 de diciembre y 54,800 millones en diez minutos con las separaciones mínimas el 21 de diciembre" >}}
{{< stat "0" "tramas malas en cada prueba de una hora, con y sin corrección de errores" >}}
{{< stat "15 fs" "resolución del reloj de hardware; la hora del día está enganchada a él hasta el último bit" >}}
{{< stat "23 / 24" "tramas que llegan justo detrás de la anterior durante diez minutos en silicio: 54.8 mil millones de tramas, cada byte comprobado, 0 errores (21 dic)" >}}
{{< stat "50 / 50" "entradas en reposo de bajo consumo enviadas y reconocidas en silicio, con 0 errores de codificación y 43.4 millones de tramas al salir del reposo, 0 errores: señalización Energy Efficient Ethernet (21 dic)" >}}
{{< stat "0" "cargas de registro en el codificador de línea durante 60 millones de ciclos de reposo y de reposo de bajo consumo, en ambos sentidos, en silicio; 27 % de sus cargas omitidas a carga completa, con 0 errores (22 dic)" >}}
{{< stat "15 / 15" "contadores de transmisión iguales a sus gemelos de recepción en 43.4 millones de tramas: un enlace que se audita a sí mismo, en silicio (16 dic)" >}}
{{< stat "16,000" "celdas lógicas menos para la nueva autocomprobación a doble ancho; la comprobación corrió en silicio el 15 de diciembre con 0 tramas malas" >}}
{{< /stats >}}

{{< aviso "Patente en proceso" >}}
La arquitectura del receptor con corrección de errores es nueva y su proceso de
patente está en curso. Esta página muestra lo que logra el núcleo; los detalles
de la tecnología se reservan hasta que ese proceso lo permita. Los resultados del tiempo de precisión se publican; los métodos detrás de ellos no.
{{< /aviso >}}

**ETH_1T6 es el motor Ethernet propio de Hercoss para el HERCOSS Exxo A1: las
capas MAC, PCS y de corrección de errores de un puerto de 1.6 terabits por
segundo, diseñado desde una hoja en blanco.** En nuestro laboratorio, con
métodos propios, pasó pruebas de una hora a carga completa, **312,800 millones
de tramas y ninguna mala,** junto con sincronización de tiempo IEEE 1588 de
nivel nanosegundo hecha por completo en hardware. Su lógica solo conmuta cuando
fluye tráfico, así que un enlace ocioso o poco usado casi no consume energía
dinámica.

{{< fig "eth-hero21.es.svg" "ETH_1T6 medido en silicio en nuestro laboratorio, diciembre de 2026: más de un billón de tramas sin error en cuatro pruebas a carga completa." >}}

{{< fig "eth-blocks.es.svg" "Diagrama de bloques del núcleo ETH_1T6: cliente, MAC, control de flujo, PCS, RS-FEC, carriles, unidad de tiempo de precisión, banco de registros, desactivación por actividad." >}}

## Nuevo el 22 de diciembre: codificación de línea que descansa con el enlace {#coder}

**El codificador de línea de ETH_1T6 descansa ahora siempre que el enlace
descansa, validado en silicio en nuestro laboratorio.** Con el enlace en reposo,
y otra vez en reposo de bajo consumo, **durante más de 60 millones de ciclos
cada uno, no se cargó ni una etapa de registro del codificador, en ningún
sentido.** A carga completa también se omite **el 27 % de sus cargas.**

{{< fig "eth-coder22.es.svg" "Codificación de línea que descansa con el enlace, en silicio: ninguna carga de registro en reposo ni en reposo de bajo consumo, 27 % menos a carga completa, y los datos en la línea sin cambios bit a bit. Ilustración del resultado, no del método." >}}

- **Los datos en la línea no cambian, bit a bit:** cada prueba de tráfico,
  marcas de tiempo y reposo de bajo consumo pasa con **0 errores.**
- **En simulación,** el codificador en reposo se comparó ciclo a ciclo con un
  codificador siempre activo en tres anchos: **idéntico.**
- **El tráfico se reanuda dentro del tiempo de despertar del estándar** tras el
  reposo de bajo consumo, según lo leyó en la línea un lector independiente en
  simulación.

**Lo que esto significa, y lo que no:** lo medido son cargas de registro, no
vatios. En el prototipo la red de reloj funciona de todos modos, así que **no
afirmamos ninguna cifra de consumo.** En un chip, cada una de estas etapas tiene
su propia puerta de reloj, de modo que los registros del codificador se detienen
con el enlace; el aleatorizador y la corrección de errores siguen funcionando,
como exige el estándar. Junto con la desactivación por actividad del MAC y la
señalización de reposo del 21 de diciembre, esto completa el paso de energía de
la hoja de ruta que se puede demostrar antes de unir el núcleo a su
transceptor.

{{< fig "eth-prod22.es.svg" "Estado de producción de ETH_1T6 al 22 de diciembre de 2026: diseñado, verificado en simulación, validado en silicio." >}}

La suite de verificación tiene ahora **71 corridas de prueba automáticas.** Con
esta versión llega también una corrección honesta: la configuración de doble
ancho debe volver a medirse en timing tras un cambio de timing posterior, así
que hasta que esa corrida esté hecha ya no afirmamos que cierre timing con el
reloj del prototipo. Sus funciones siguen verificadas en simulación.

## Nuevo el 21 de diciembre: Energy Efficient Ethernet en silicio {#eee}

**ETH_1T6 habla ahora el lenguaje Energy Efficient Ethernet de los puertos
ópticos de su clase, validado en silicio en nuestro laboratorio.** Cuando el
enlace no tiene nada que enviar, el núcleo señala reposo de bajo consumo al otro
extremo y al módulo óptico para que ahorren energía; cuando vuelve el tráfico,
la línea despierta y cada trama llega intacta.

{{< fig "eth-eee21.es.svg" "Señalización Energy Efficient Ethernet en silicio: la línea reposa, despierta y vuelve a llevar tráfico, en ambas direcciones, con cero errores. Ilustración del resultado, no del método." >}}

- **Medio segundo de reposo de bajo consumo continuo** a través de la
  codificación de línea, en ambas direcciones: **0 errores de codificación.**
- **Tráfico al salir del reposo y de vuelta a él:** **43.4 millones de tramas**
  a carga completa, cada byte comprobado, **0 errores.**
- **50 ráfagas con pausas:** 50 entradas en reposo de bajo consumo enviadas,
  **50 reconocidas.**
- **El tiempo de precisión no se ve afectado:** estampado de tiempo en un paso
  con el modo activo, **434.4 millones de tramas por fase de prueba, 0
  predicciones de salida fallidas.**

Es el modo de despertar rápido que usan los puertos ópticos de esta clase. Es la
señal estándar que permite al resto del enlace ahorrar energía; dentro del
núcleo, la desactivación por actividad ya detiene la lógica entre tramas. **No
afirmamos ninguna cifra de consumo: no se midió ninguna.** Lo siguiente en esta
línea: ahorro de energía dentro de la codificación de línea mientras el enlace
reposa, y el modo de sueño profundo cuando el núcleo se una a su transceptor.

## Nuevo el 21 de diciembre: diez minutos con casi todas las tramas pegadas {#b2b}

**Durante diez minutos a carga completa, 23 de cada 24 tramas llegaron justo
detrás de la anterior, y ETH_1T6 las recibió todas, validado en silicio en
nuestro laboratorio.** Son **54.8 mil millones de tramas: 52.5 mil millones sin
ningún espacio delante y 16.0 mil millones con solo 1 a 3 bytes entre ellas.
Todas las tramas correctas, cada byte comprobado, 0 errores.** Lo mismo con
paradas de flujo, retirada de etiquetas VLAN y estampado de tiempo en un paso.

{{< fig "eth-b2b21.es.svg" "De 8 de 24 a 23 de 24: el 21 de diciembre casi todas las tramas llegaron justo detrás de la anterior, durante diez minutos, en silicio. Ilustración del resultado, no del método." >}}

El 20 de diciembre llegaba así de cerca más o menos una trama de cada tres;
ahora son casi todas, el flujo continuo más exigente que puede entregar una
línea conforme. Con esta prueba, ETH_1T6 ha pasado **más de un billón de tramas
en silicio sin un solo error,** contando las tres pruebas de una hora y esta de
diez minutos.

**Ahora ambas direcciones se comprueban contra referencias que no comparten
nada con el núcleo** (verificado en simulación). En transmisión, cada separación
que ETH_1T6 pone en la línea es igual, al byte, a la que calcula un codificador
escrito aparte a partir del estándar, con y sin la regla de 12 bytes de media.
En recepción, un escritor de línea hecho solo con el texto del estándar envió
todas las tramas pegadas: 2,000 de 2,000 correctas en los cuatro anchos. Es una
evidencia sólida de que el núcleo sigue el estándar en ambas direcciones. Aún no
es una prueba contra equipos de otro fabricante; eso viene después.

{{< fig "eth-indep21.es.svg" "Transmisión y recepción, cada una comparada con una referencia escrita aparte a partir del estándar. Verificado en simulación." >}}

## Nuevo el 20 de diciembre: recibe las separaciones más cortas que puede llevar una línea {#rxgap}

**ETH_1T6 recibe ahora tramas que llegan con apenas un byte entre ellas, lo
mínimo que puede llevar cualquier línea Ethernet de esta clase, validado en
silicio en nuestro laboratorio.** A carga completa el receptor tomó **27.3
millones de tramas, 9.1 millones de ellas justo detrás de la anterior y 2.3
millones con separaciones de 1 a 3 bytes, cada byte comprobado, 0 errores.** Hizo
lo mismo con pausas de flujo, tramas cortas, retirada de VLAN y marcas de tiempo
de un paso, donde **455.7 millones de tramas por fase de prueba** mantuvieron
cada hora de salida predicha exactamente.

{{< fig "eth-rxgap20.es.svg" "Tramas que llegan una justo detrás de otra o con separaciones de solo 1 a 3 bytes, recibidas en silicio el 20 de diciembre de 2026 con cada byte comprobado. Ilustración del resultado, no del método." >}}

Un receptor que solo funciona cuando las tramas llegan bien espaciadas es una
demostración de laboratorio; un puerto de producción debe aceptar todo lo que
envíe una línea conforme al estándar. En simulación el receptor también fue
alimentado por un escritor de línea construido de forma independiente, solo
con el texto del estándar, con todas las tramas pegadas: **2,000 de 2,000 bien
en los cuatro anchos.** Es evidencia de que el receptor sigue el estándar; las
pruebas con equipos de otros fabricantes vienen después.

{{< fig "eth-prod20.es.svg" "Estado de producción de ETH_1T6 al 20 de diciembre de 2026: diseñado, verificado en simulación y validado en silicio, parte por parte." >}}

La suite de verificación cuenta ahora con **56 corridas de prueba
automáticas,** en cada cambio.

## Nuevo el 18 de diciembre: la separación estándar entre tramas {#gap}

**ETH_1T6 mantiene ahora la separación entre tramas en los 12 bytes de media
que pide el estándar Ethernet, validado en silicio en nuestro laboratorio.**
Antes la separación variaba entre 12 y 19 bytes. A carga completa el núcleo
envió **44.1 millones de tramas con la separación estándar, 17.4 millones de
ellas más juntas que antes, cada byte comprobado, 0 errores,** también con
pausas de flujo, tramas cortas y retirada de etiquetas VLAN. **El mismo enlace
lleva ahora un 1.45 % más de tramas en el mismo tiempo.**

{{< fig "eth-gap18.es.svg" "Antes y después: la separación entre tramas ahora promedia los 12 bytes del estándar Ethernet, en silicio el 18 de diciembre de 2026. Ilustración del resultado, no del método." >}}

**Dos pruebas más de una hora en silicio, ambas con la separación estándar.**
La primera corrió **317,300 millones de tramas a carga completa, 0 malas, cada
hora de salida predicha exactamente.** La segunda añadió marcas de tiempo de un
paso en ambos sentidos: **317,300 millones de tramas, 0 malas, 158,700 millones
de mensajes PTP editados por sentido y 105,800 millones de checksums UDP
actualizados por sentido, todos correctos.** Junto con la primera prueba del 12
de diciembre, ETH_1T6 ya ha corrido **más de 940 mil millones de tramas en
silicio sin un solo error.**

{{< fig "eth-soak18.es.svg" "Tres pruebas de una hora en silicio a carga completa: más de 940 mil millones de tramas, ninguna mala." >}}

El tiempo de precisión sigue el ritmo del flujo más apretado: **440.7 millones
de tramas por fase de prueba, cada hora de salida aún predicha exactamente (0
fallos), cada trama con marca de tiempo editada a tiempo, cada checksum UDP
correcto.**

Con esta versión, el primer paso de la hoja de ruta, lo esencial de un MAC de
producción, está hecho y validado en silicio. La configuración de doble ancho
se reajustó el mismo día y **volvió a cerrar timing con todas las funciones
validadas hasta ese día** (queda pendiente una nueva comprobación tras un trabajo de timing posterior, ver 22 de diciembre). La suite de verificación creció a **44 corridas de
prueba automáticas.**

## Nuevo el 16 de diciembre: un enlace que se audita a sí mismo {#audit}

**Cada contador de transmisión de ETH_1T6 tiene ahora un gemelo de recepción, y
en un enlace sano los dos deben coincidir exactamente.** En silicio, en nuestro
laboratorio, coincidieron: **los 15 contadores** (tramas, bytes, clases de
dirección, tramas etiquetadas y nueve clases de tamaño) **iguales a sus gemelos
hasta la última cuenta en 43.4 millones de tramas.**

{{< fig "eth-audit16.es.svg" "Contadores de transmisión y sus gemelos de recepción, 15 de 15 iguales en 43.4 millones de tramas, en silicio el 16 de diciembre de 2026." >}}

Si una dirección falla, la diferencia la señala de inmediato, **sin equipo de
prueba.** Para un operador significa encontrar fallos solo con los contadores;
para un satélite, un enlace que puede informar de su propia salud desde órbita.

**El mismo día pasó en silicio el relleno automático de tramas cortas.** El
núcleo completa por sí mismo las tramas de 1 a 59 bytes hasta el mínimo
Ethernet: **28.6 millones de tramas cortas a carga completa, con y sin pausas
de flujo, cada byte de ellas y de sus vecinas comprobado, 0 errores.**

{{< fig "eth-pad16.es.svg" "Tramas cortas rellenadas hasta el mínimo Ethernet a carga completa, en silicio el 16 de diciembre de 2026." >}}

**Más tarde ese día pasó también en silicio la retirada de etiquetas VLAN en
recepción.** El núcleo saca la etiqueta VLAN de cada trama etiquetada y entrega
su valor al host junto a la trama, así el software nunca tiene que analizarla:
**81.5 millones de tramas etiquetadas a carga completa, con y sin pausas de
flujo, cada byte restante comprobado, 0 errores, y cada valor de etiqueta leído
correctamente.**

{{< fig "eth-vlan16.es.svg" "Etiquetas VLAN retiradas en recepción y entregadas al host junto a sus tramas, en silicio el 16 de diciembre de 2026. Ilustración del resultado, no del método." >}}

Las tres funciones forman parte del primer paso de la hoja de ruta, lo esencial
que todo MAC comercial debe tener. **Tres funciones de producción, entregadas y
validadas en silicio en un solo día.**

## Nuevo el 15 de diciembre: una autocomprobación que cuesta menos silicio

Un chip que transporta el tráfico de una nave espacial o de un centro de datos
debe notar sus propios fallos antes de que lleguen a la red. ETH_1T6 siempre ha
comprobado su propia salida con una guardia de transmisión. **La nueva guardia
muestreada hace el mismo trabajo con una fracción del silicio:** en lugar de un
segundo receptor completo, un comprobador pequeño despierta para una trama a la
vez.

**El 15 de diciembre corrió en silicio en nuestro laboratorio a carga completa
de línea: 18.8 millones de tramas transmitidas verificadas por fase de prueba,
una de cada 24, con 0 malas.** A doble ancho ahorra **16,000 celdas lógicas** y
el timing se cumplía entonces (queda pendiente una nueva comprobación tras un trabajo de timing posterior). En simulación da el veredicto correcto para cada
trama buena y cada trama corrupta a 8, 16 y 32 bloques por ciclo.

{{< fig "eth-guard15.es.svg" "La autocomprobación muestreada en la ruta de transmisión 1.6T: una trama de cada 24 verificada a carga completa, 0 malas. Ilustración del resultado, no del método." >}}

Menos lógica significa menos área y menos consumo en el chip de producción. El
A1 tolerante a radiación conserva la guardia completa; los productos que no la
necesitan pueden usar la pequeña.

## Por qué importa el tiempo preciso

La Ethernet rápida ya no es solo velocidad. **La radio 5G y 6G, las redes de
centros de datos, el control industrial y los satélites necesitan que cada nodo
coincida en la hora, al nanosegundo,** por los mismos enlaces que llevan los
datos. Eso es difícil justo donde los enlaces son más rápidos: la corrección de
errores (FEC), que todo enlace de alta velocidad necesita, perturba el tiempo de
las tramas que protege.

**ETH_1T6 está construido alrededor de ese problema.** Sus marcas de tiempo no
se mueven cuando el FEC está activo. Y no pide que se crea esa afirmación:
**el núcleo comprueba su propio tiempo en cada trama, en hardware, mientras
corre.**

## Qué hace

ETH_1T6 convierte un flujo de paquetes en una línea Ethernet de 1.6 Tb/s y de
vuelta, comprueba cada trama y marca el tiempo en las tramas que llevan relojes.

- **MAC:** codificación y decodificación de tramas, generación y comprobación de FCS, relleno automático de tramas cortas, retirada de etiquetas VLAN en recepción, la separación estándar de 12 bytes de media entre tramas, señalización de reposo de bajo consumo Energy Efficient Ethernet, estadísticas de transmisión y recepción, filtrado de direcciones, longitud máxima, control de flujo
  (PAUSE y PFC por prioridad), señalización de fallos del enlace.
- **PCS y FEC:** codificación de línea, aleatorización y corrección de errores
  Reed–Solomon, para las tasas de error de la óptica de 200G por carril.
- **Tiempo de precisión IEEE 1588 / 802.1AS:** un reloj de hardware, un reloj de
  hora del día en hardware, marcas de tiempo al transmitir y recibir, y
  operación de un paso: el núcleo escribe la hora en la propia trama al salir, a
  velocidad de línea, para relojes transparentes y mensajes Sync de grandmaster,
  sobre Ethernet, UDP/IPv4 y UDP/IPv6.
- **Autocomprobación:** una guardia de transmisión verifica la salida del propio
  núcleo, así un fallo dentro del chip se detecta antes de llegar a la red.
- **Ancho escalable:** un diseño cubre puertos de 200G, 400G, 800G y 1.6T.

## Probado en nuestro laboratorio

Cada resultado de abajo se midió en silicio en nuestro laboratorio, con métodos
propios, a carga completa de línea, con cero errores salvo que una cifra diga
otra cosa.

{{< fig "eth-sil22.es.svg" "Hitos validados en silicio, lo más reciente primero. Cada prueba a carga completa: ninguna trama mala." >}}

| Fecha (2026) | Hito | Resultado medido |
|---|---|---|
| 22 dic | **Codificación de línea que descansa con el enlace** | Con el enlace en reposo, y otra vez en reposo de bajo consumo, durante más de 60 millones de ciclos cada uno: **no se cargó ni una etapa de registro del codificador,** en ningún sentido. A carga completa también se omite el **27 %** de sus cargas. Los datos en la línea no cambian, bit a bit: cada prueba de tráfico, marcas de tiempo y reposo pasa con **0 errores** |
| 21 dic | **Energy Efficient Ethernet: señalización de reposo de bajo consumo** | Medio segundo de señalización continua de reposo de bajo consumo a través de la codificación de línea en ambas direcciones con **0 errores de codificación.** Tráfico que arranca desde el reposo y vuelve a él: **43.4 millones de tramas** a carga completa, cada byte comprobado, **0 errores;** 50 ráfagas con pausas, 50 entradas enviadas y 50 reconocidas. Estampado de tiempo en un paso sin afectar: 434.4 millones de tramas por fase de prueba, 0 predicciones fallidas |
| 21 dic | **Diez minutos con las separaciones mínimas, casi todas las tramas** | **54.8 mil millones de tramas** a carga completa con **23 de cada 24** llegando justo detrás de la anterior y **16.0 mil millones** de ellas con solo 1 a 3 bytes entre medias: todas correctas, cada byte comprobado, **0 errores.** También con paradas de flujo, retirada de etiquetas VLAN y estampado de tiempo en un paso |
| 20 dic | **Recepción con las separaciones más cortas de la línea** | Tramas que llegan con apenas un byte entre ellas: **27.3 millones de tramas** a carga completa, **9.1 millones** justo detrás de la anterior y **2.3 millones** con separaciones de 1 a 3 bytes, cada byte comprobado, **0 errores.** También con pausas de flujo, tramas cortas, retirada de VLAN y marcas de tiempo de un paso |
| 18 dic | **Pruebas de una hora con la separación estándar** | **317,300 millones de tramas** a carga completa, **0 malas,** cada hora de salida predicha exactamente. Una segunda hora con marcas de tiempo de un paso en ambos sentidos: **317,300 millones de tramas, 0 malas,** 158,700 millones de mensajes PTP editados por sentido, 105,800 millones de checksums UDP actualizados por sentido, todos correctos |
| 18 dic | **Separación estándar entre tramas (12 bytes de media)** | **44.1 millones de tramas** a carga completa con separaciones de 12 bytes de media, como pide el estándar Ethernet, 17.4 millones de ellas enviadas más juntas que antes; cada byte comprobado, **0 errores.** También con pausas de flujo, tramas cortas y retirada de VLAN. **1.45 % más tramas** en el mismo tiempo |
| 18 dic | **Marcas de tiempo con la separación estándar** | **440.7 millones de tramas** por fase de prueba: cada hora de salida aún predicha exactamente (0 fallos), cada trama con marca de tiempo editada a tiempo, cada checksum UDP correcto |
| 16 dic | **Retirada de etiquetas VLAN en recepción** | **81.5 millones de tramas etiquetadas** a carga completa, con y sin pausas de flujo: cada etiqueta retirada y entregada al host junto a su trama, cada byte restante comprobado, **0 errores;** todos los valores de etiqueta leídos correctamente |
| 16 dic | **Relleno automático de tramas cortas** | **28.6 millones de tramas** de 1 a 59 bytes rellenadas al mínimo Ethernet a carga completa, con y sin pausas de flujo; cada byte de ellas y de sus vecinas comprobado, **0 errores** |
| 16 dic | **Un enlace que se audita a sí mismo** | En **43.4 millones de tramas,** los **15 contadores de transmisión** (tramas, bytes, clases de dirección, tramas etiquetadas, nueve clases de tamaño) iguales a sus gemelos de recepción hasta la última cuenta |
| 15 dic | **Transmisión con autocomprobación de bajo consumo** | **18.8 millones de tramas** verificadas por fase de prueba a carga completa (1 de cada 24), **0 malas,** con 16,000 celdas lógicas menos a doble ancho |
| 13 dic | **Reloj de hora del día en hardware** | Enganchado al reloj de hardware hasta el último bit (15 fs) en **2,000 de 2,000 muestras,** pasando cambios de segundo, cambios de frecuencia y saltos de tiempo |
| 13 dic | **Sync de un paso (grandmaster)** | **21.7 millones de mensajes Sync** marcados en vuelo; cada checksum UDP sigue correcto |
| 12 dic | Prueba de una hora, reloj transparente de un paso | **312,800 millones de tramas, 0 malas;** 156,400 millones de mensajes PTP editados en cada sentido; 104,300 millones de checksums UDP actualizados, todos correctos |
| 12 dic | **Predicción de la hora de salida** | 312,800 millones de tramas predichas antes de codificar y comprobadas al salir: **0 fallos** |
| 11 dic | Autoprueba con tráfico completo | 451.8 millones de tramas por fase, 0 malas; un error de línea inyectado detectado exactamente una vez; estadísticas, filtrado, PAUSE, PFC y fallo de enlace pasan |
| dic | Prueba de una hora con FEC Reed–Solomon | **312,700 millones de tramas, 0 palabras de código malas** |
| dic | Consumo proporcional a la actividad | En más de 60 millones de ciclos ociosos, **ninguna etapa de registros conmutó** |

## Tiempo de precisión, escrito en la trama a velocidad de línea

{{< fig "eth-onestep.es.svg" "Marcas de tiempo de un paso: la hora exacta se escribe en cada trama PTP al salir, con su checksum UDP válido. Ilustración del resultado, no del método." >}}

- **Marcas de un paso con cualquier ancho:** varias tramas por ciclo, en ambos
  sentidos, cada una corregida en vuelo con su checksum UDP válido, a velocidad
  de línea completa.
- **Hora de grandmaster en hardware:** la hora del día se escribe en los
  mensajes Sync al salir, desde un reloj enganchado al reloj de hardware hasta
  el último bit. **Los 15 fs son la resolución del reloj de hardware** y la
  exactitud de ese enganche.
- **Exacto con FEC:** con la corrección de errores activa, el retardo de lazo
  medido de las tramas PTP es de 120.000 ns para cada trama, mínimo igual a
  máximo (6.667 ns de dispersión sin la compensación).

{{< fig "eth-ts.es.svg" "Retardo de lazo de tramas PTP con RS-FEC activo: de 120.000 a 126.667 ns sin compensación, 120.000 ns para cada trama con ella. Medido en silicio." >}}

## En verificación, aún no en silicio

Estos resultados vienen de nuestra suite de **71 corridas de prueba automáticas,**
cada uno comparando cada byte que produce el núcleo con un modelo de referencia
independiente.

{{< fig "eth-simv22.es.svg" "Resultados verificados en simulación, separados de los resultados en silicio." >}}

- **Ancho completo de 1.6 Tb/s:** la configuración más ancha, con varias tramas
  por ciclo, corre cada prueba de marcas de un paso byte a byte con **cero
  diferencias.**
- **Doble ancho** (el doble de la configuración validada en silicio): todas las funciones validadas hasta hoy están verificadas en simulación; su timing con el reloj del prototipo se está reconfirmando tras un cambio de timing posterior, y lo volveremos a afirmar cuando esa corrida esté hecha.
- **Guardia de transmisión muestreada, en cada ancho:** a 8, 16 y 32 bloques por ciclo, cada trama de prueba buena y corrupta recibió el veredicto correcto (validada en silicio a 8 bloques por ciclo el 15 de diciembre).
- **Receptor contra un escritor de línea independiente (20 de diciembre):** un escritor hecho solo con el texto del estándar alimentó al receptor con todas las tramas pegadas, en los cuatro anchos: 2,000 de 2,000 bien en cada uno. Evidencia de que el receptor sigue el estándar; aún no es una prueba contra equipos de otro fabricante.
- **Transmisor contra un codificador independiente (21 de diciembre):** cada separación de la línea transmitida es igual, al byte, a la que calcula un codificador escrito aparte a partir del estándar, con y sin la regla de 12 bytes de media. Con el escritor de línea en recepción, ambas direcciones se comparan ahora con referencias que no comparten nada con el núcleo; aún no es una prueba contra equipos de otro fabricante.
- **Codificador en reposo y despertar (22 de diciembre):** el codificador de línea en reposo coincide ciclo a ciclo con un codificador siempre activo en tres anchos, y el tráfico se reanuda dentro del tiempo de despertar del estándar tras el reposo de bajo consumo.

La validación en silicio de las configuraciones más anchas sigue en el chip de
prueba A1 y en prototipos mayores.

## Lo nuevo

- **Sabe cuándo saldrá una trama antes de construirla.** La hora exacta de
  salida de cada trama se conoce a la entrada del núcleo; en silicio, 312,800
  millones de ellas, **0 fallos.** Eso hace posibles las marcas de un paso a
  1.6 Tb/s sin buffers extra.
- **Marcas de un paso con cualquier ancho,** en ambos sentidos, a velocidad de
  línea completa.
- **Hora de grandmaster en hardware,** enganchada al reloj de hardware hasta el
  último bit.
- **Consumo que sigue al tráfico.** Las etapas de registros solo conmutan
  mientras pasan tramas; un enlace ocioso casi no consume energía dinámica.
- **Un chip que se comprueba a sí mismo.** Una guardia de transmisión verifica
  la salida del propio núcleo; la nueva guardia muestreada lo hace con una
  fracción del área.
- **Un diseño, cuatro velocidades de puerto:** de 200G a 1.6T desde el mismo
  código verificado.

## Hasta dónde llega

{{< fig "eth-scale.es.svg" "Un código verificado para cuatro velocidades de puerto, y la canalización después. 1.6 Tb/s es la meta de la arquitectura, verificada en simulación a ancho completo." >}}

El mismo núcleo sirve **un enlace de 200G en un satélite, uno de 400G u 800G en
una estación terrena y un puerto de 1.6T en un switch de centro de datos,** con
el mismo tiempo de precisión en todos: la sincronía que necesitan la radio 5G y
6G, las redes de centros de datos, el control industrial y las constelaciones de
satélites. El siguiente paso, la canalización, permite que un núcleo corra **un
puerto de 1.6T o hasta ocho puertos de 200G.**

## Hecho para producción

ETH_1T6 está escrito para un chip de producción, no para un demostrador de
laboratorio.

- **Bajo consumo por construcción:** la desactivación por actividad detiene las
  etapas entre tramas (60 millones de ciclos ociosos, cero conmutación en
  silicio); la guardia muestreada sustituye un segundo receptor completo por un
  comprobador pequeño que despierta para una trama a la vez. Desde el 22 de diciembre los registros del codificador de línea también descansan con el enlace: 0 cargas en reposo, en silicio.
- **Código portable:** descripción de hardware simple y neutral, el mismo código
  para prototipos FPGA y para un proceso ASIC, con la desactivación de reloj asignada uno a uno a la habilitación de cada etapa.
- **Autoprueba integrada:** generador de tráfico, comprobador y contadores en el
  diseño, para probar cada pieza fabricada a velocidad en la línea de
  producción.
- **Huella configurable:** funciones como las marcas de grandmaster o la guardia
  completa pueden omitirse donde un producto no las necesita; la variante del A1
  tolerante a radiación conserva la guardia completa.
- **Disciplina de verificación:** 71 corridas automáticas contra modelos de
  referencia independientes, en cada cambio, más pruebas de una hora en silicio. La señalización de reposo de bajo consumo Energy Efficient Ethernet, validada en silicio el 21 de diciembre, permite al otro extremo y al módulo óptico ahorrar energía mientras el enlace reposa.

## Dónde está el riesgo

La pregunta que un inversionista hace sobre un núcleo así es sencilla: ¿qué
falta por demostrar? **La mayor parte ya está resuelta.** La lógica Ethernet,
el tiempo de precisión, el consumo que sigue al tráfico, la autocomprobación, los contadores que se auditan solos, el relleno automático, la retirada de etiquetas VLAN, la separación estándar entre tramas y la autoprueba de producción corren en silicio en nuestro laboratorio. El ancho completo de 1.6 Tb/s y la autocomprobación en cada ancho pasan en simulación, y el doble ancho tiene todas las funciones verificadas, con su timing en reconfirmación tras un trabajo de timing posterior.

Desde el 21 de diciembre, la señalización de reposo de bajo consumo Energy Efficient Ethernet también corre en silicio con cero errores.

Desde el 21 de diciembre, el receptor también ha aguantado diez minutos de tráfico casi continuo con tramas pegadas en silicio, y ambas direcciones coinciden con referencias independientes en simulación.

{{< fig "eth-risk22.es.svg" "Lo ya resuelto en silicio, lo resuelto en simulación y lo que queda antes del chip." >}}

Lo que falta es corto y conocido: la configuración de ancho completo en el chip
de prueba A1, el reloj de producción en el proceso del chip, el SerDes PAM4 de
224G, que Hercoss diseñará o licenciará, y las funciones comerciales de la
lista de abajo. Cada punto tiene un resultado medible que dice cuándo está
hecho. **El plan es llevar ETH_1T6 a silicio con el chip de prueba A1; para esa
fase es la ronda de financiación actual.**

## Lo siguiente

{{< fig "eth-road22.es.svg" "Las próximas versiones, en orden: las dos primeras hechas en silicio, terminando con la configuración de ancho completo en el chip de prueba A1." >}}

1. **Esenciales de MAC de producción.** Hecho y validado en silicio: relleno automático, estadísticas de transmisión por tamaño y retirada de etiquetas VLAN en recepción (16 de diciembre), y la separación estándar de 12 bytes de media entre tramas (18 de diciembre), y la recepción con las separaciones más cortas de la línea (20 de diciembre), diez minutos con 23 de 24 tramas pegadas (21 de diciembre); ambas direcciones coinciden con referencias independientes en simulación (21 de diciembre). Siguiente: evidencia de interoperabilidad con equipos de otros fabricantes, trama por trama contra referencias independientes.
2. **Energy Efficient Ethernet.** Hecho y validado en silicio: señalización de reposo de bajo consumo en el modo de despertar rápido que usan los puertos ópticos de esta clase (21 de diciembre), y codificación de línea que descansa con el enlace (22 de diciembre). Siguiente: el modo de sueño profundo cuando el núcleo se una a su transceptor.
3. **Time-Sensitive Networking:** interrupción de tramas (IEEE 802.3br) y
   planificación consciente del tiempo (IEEE 802.1Qbv) sobre el reloj de
   hardware.
4. **Descarga de checksums IPv4, TCP y UDP.**
5. **Canalización:** un puerto de 1.6T o hasta ocho de 200G desde el mismo
   núcleo.
6. **MACsec (IEEE 802.1AE):** cifrado a velocidad de línea.
7. **Validación en silicio de la configuración de ancho completo** en el chip de
   prueba A1.

## Dónde somos honestos

Las cifras en silicio vienen de una configuración más estrecha del mismo diseño,
en nuestro laboratorio. **1.6 Tb/s es la meta de la arquitectura: está
verificada en simulación a ancho completo, aún no medida en silicio.** Los
conteos sin errores vienen de corridas de una hora con el tráfico propio del
núcleo, a carga completa. Los 15 fs son la resolución del reloj de hardware, no
la exactitud de tiempo de red de extremo a extremo. La guardia muestreada está validada en silicio en la configuración más estrecha; las configuraciones más anchas están verificadas en simulación.

La cifra de más de un billón de tramas es la suma de cuatro pruebas en silicio con cero tramas malas: tres de una hora y una de diez minutos. Las comparaciones con referencias independientes son simulaciones; todavía no se ha conectado ningún equipo de otro fabricante.

Energy Efficient Ethernet está validado como señalización, en el propio lazo del núcleo y aún no contra el puerto de otro fabricante; no se ha medido ninguna cifra de consumo.

El codificador en reposo se mide en cargas de registro, no en vatios; no existe cifra de consumo para él. La afirmación de timing del doble ancho queda retirada hasta que la configuración se vuelva a medir.

## El método

Cada resultado de esta página sigue la misma regla: **simularlo, sintetizarlo y
luego probarlo en la placa.** Nada se reporta como funcionando hasta que haya
corrido en silicio con contadores independientes en ambos extremos del enlace, y
cada cambio corre al menos una hora de tráfico continuo antes de contar. Donde el silicio no puede mostrar un evento raro, lo muestra la emulación compilada del mismo código, y la página dice cuál es cuál.

## Construido sobre Ethernet probado

El núcleo 1.6T se basa en la familia Ethernet de Hercoss que ya funciona en
silicio FPGA: un MAC y PCS de 40G que interoperan con una tarjeta de red
comercial en una prueba de una hora con cero errores, Ethernet de 25G, un enlace
SerDes de 103 Gb/s y un núcleo de tiempo de precisión (PTP). Vea [Enlaces de alta velocidad](/es/projects/high-speed-links/).

## En el Exxo A1

En el [HERCOSS Exxo A1](/es/projects/hercoss-exxo-a1/), este núcleo maneja el
puerto 1.6TbE en ocho carriles PAM4 de 224 Gb/s, parte de los hasta ~2 Tbps de
Ethernet que el chip puede llevar a la vez.

*Los detalles de la tecnología se reservan mientras la patente está en proceso.*
Para consultas técnicas o de inversión:
[adrian@hercoss.com](mailto:adrian@hercoss.com) ·
[Invertir en Hercoss →](/es/invest/)
