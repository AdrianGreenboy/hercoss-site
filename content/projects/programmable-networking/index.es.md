---
build:
  publishResources: false
title: "Redes programables en órbita"
layout: article
weight: 10
estado: "17 dic 2026: seis campañas de verificación automáticas · un paquete por ciclo de reloj de entrada y de salida, medido en simulación · tablas de reenvío cambiadas en vivo sin alterar el tráfico · simulación del sistema completo, aún no silicio"
hidecover: true
seotitle: "Redes programables en órbita – HERCOSS Exxo A1 | Hercoss"
summary: "Hercoss integra un motor de procesamiento de paquetes P4 reprogramable en su chip espacial europeo, para que satélites y constelaciones cambien su enrutamiento, seguridad y prioridades con una subida de software."
keywords: ["redes espaciales", "enrutamiento de constelaciones", "P4", "SDN en el espacio", "enlaces entre satélites", "chip espacial europeo", "SoC tolerante a radiación"]
datos:
  - "Seis campañas de verificación automáticas, cada paquete y contador comprobado"
  - "1 paquete por ciclo de entrada y salida, sostenido (medido en simulación)"
  - "Tablas cambiadas con tráfico en curso (medido en simulación)"
  - "Una salida bloqueada no detiene a las demás (medido en simulación)"
  - "Cientos de Gb/s por canal de procesamiento (objetivo de diseño)"
---

{{< stats >}}
{{< stat "1 / ciclo" "paquete de entrada y de salida, sostenido, sin pausa entre paquetes (medido en simulación)" >}}
{{< stat "< 200" "ciclos de reloj del primer bit dentro al primer bit fuera (medido en simulación)" >}}
{{< stat "6" "campañas de verificación automáticas: cada paquete de salida y cada contador comparados con un modelo de referencia exacto" >}}
{{< stat "0" "paquetes perdidos en las salidas no afectadas cuando una salida se bloquea (medido en simulación)" >}}
{{< stat "100s Gb/s" "por canal de procesamiento en el nodo de fabricación del chip, escalable hacia el terabit (objetivo de diseño)" >}}
{{< /stats >}}

{{< aviso "Estado: simulación del sistema completo" >}}
Este motor está verificado en simulación del sistema completo, donde cada
paquete de salida y cada estadística se comparan con un modelo de referencia
exacto. No ha corrido en silicio. Cada cifra de esta página lleva la etiqueta
**medido en simulación** u **objetivo de diseño**. El motor se completa y se
endurece primero en simulación; la validación en silicio llega con su
integración en el chip.
{{< /aviso >}}

**La red dentro del satélite se vuelve software.** Un motor de procesamiento de
paquetes en hardware, reprogramable, integrado en el HERCOSS Exxo A1, para que
satélites y constelaciones cambien cómo enrutan, protegen y priorizan los datos
con una subida de software en lugar de hardware nuevo.

{{< fig "sdn-hero.es.svg" "Una constelación es una red: cada satélite reenvía tráfico a sus vecinos y a tierra. Con el HERCOSS Exxo A1 a bordo, el comportamiento de reenvío se vuelve software." >}}

## Nuevo: de escrito a probado de forma sistemática

**Desde la primera versión de esta página, el motor pasó de "escrito" a
"probado de forma sistemática", y las pruebas ya lo han hecho más pequeño, más
rápido y más robusto.**

{{< fig "sdn-camp.es.svg" "Seis campañas de verificación automáticas. Cinco pasan; la de modos de operación está corriendo ahora." >}}

Cada función del motor tiene que pasar una campaña automática antes de darse
por hecha. Una campaña envía miles de paquetes, válidos y malformados, cambia la
configuración mientras fluyen, bloquea salidas y compara cada resultado con un
modelo de referencia exacto. **Un solo bit erróneo hace fallar la corrida.**
Añadimos una campaña por cada función que nunca se ha ejercitado, y publicamos
lo que encontramos.

### Tasa completa de paquetes

Con una ráfaga continua de paquetes cortos, **el motor acepta un paquete por
ciclo de reloj y entrega un paquete por ciclo de reloj, sin pausa entre
paquetes.** El primer bit de un paquete sale menos de 200 ciclos después de
llegar. Ambas cifras están medidas en simulación.

{{< fig "sdn-rate.es.svg" "Un paquete de entrada y uno de salida en cada ciclo de reloj, medido en simulación." >}}

### Cambia de opinión sin perder un paquete

Los operadores pueden añadir, cambiar y quitar reglas de reenvío mientras el
satélite transporta tráfico. **Los flujos que no usan las entradas cambiadas se
entregan exactamente como si nada hubiera pasado; los que sí las usan siguen las
reglas nuevas de inmediato.** Medido en simulación.

{{< fig "sdn-reconf.es.svg" "Una regla de reenvío cambiada con tráfico en curso: los flujos A y B no lo notan, el flujo C sigue la regla nueva al instante. Medido en simulación." >}}

### Un enlace malo no tumba el nodo

Si una salida deja de aceptar datos, **solo espera el tráfico de esa salida,**
y cuando su búfer se llena se descarta de forma controlada, contando cada
paquete descartado. **Todas las demás salidas siguen reenviando a velocidad
completa, con 0 paquetes perdidos,** y la bloqueada se recupera limpia al
liberarse. Medido en simulación.

{{< fig "sdn-congest.es.svg" "Una salida bloqueada: las demás siguen a velocidad completa, el exceso de la bloqueada se descarta y se cuenta, y se recupera limpia. Medido en simulación." >}}

Más resultados de esta ronda:

- **Control de tráfico verificado:** los límites de tasa por clase de tráfico se
  comportan como se configuran, en ráfagas, tasas sostenidas y el tope del cupo
  (medido en simulación).
- **Cuenta completa de cada paquete perdido:** cada motivo por el que un paquete
  puede descartarse tiene su propio contador, comprobado contra el modelo de
  referencia en cada corrida.
- **Cerca de una cuarta parte menos de lógica en el elemento de procesamiento
  principal,** con las mismas funciones, tras una pasada dedicada a reducir
  tamaño (resultado de ingeniería, pre-silicio).

### Probamos para romperlo

Las campañas nuevas se escriben para ejercitar funciones que nunca se habían
ejecutado, y varias encontraron defectos reales en su primera corrida. El más
importante: la campaña de congestión mostró que **una sola salida detenida
podía parar todo el reenvío.** Es exactamente el tipo de fallo que pasa una
prueba funcional normal y falla en una red real. Se encontró en simulación, se
corrigió, y la misma campaña ahora pasa.

**Un defecto encontrado en simulación cuesta un día. El mismo defecto
encontrado en órbita cuesta una misión.**

## Por qué lo construimos

- **Las constelaciones son redes.** Las constelaciones modernas retransmiten
  datos entre satélites por enlaces láser y de radio antes de que lleguen a
  tierra. **Cada satélite es un router en el espacio.**
- **Las misiones cambian, el hardware no.** Hoy las redes a bordo suelen estar
  fijas en hardware o hechas en software sobre procesadores. El hardware fijo no
  se adapta tras el lanzamiento; el enrutamiento por software cuesta energía y no
  alcanza las tasas de datos de los instrumentos y enlaces ópticos modernos.
- **La energía es la moneda más dura en órbita.** Cada vatio gastado en mover
  paquetes es un vatio que se quita a instrumentos, propulsión o comunicaciones.
- **Soberanía.** Europa necesita su propio silicio de red de alta gama para su
  infraestructura espacial: programas de conectividad segura, observación de la
  Tierra, navegación y misiones científicas.

## Qué hace

{{< fig "sdn-chip.es.svg" "El motor está en el centro del HERCOSS Exxo A1: cualquier interfaz de alta velocidad del chip puede ser entrada o salida." >}}

- **Reprogramable en órbita.** Los operadores describen el comportamiento de
  reenvío en **P4, el lenguaje abierto de la industria para redes
  programables.** Nuestra cadena de herramientas lo compila, y el satélite adopta
  el nuevo comportamiento con una subida de software: nuevos protocolos, nuevas
  políticas de enrutamiento, nuevas reglas de seguridad, sin cambiar hardware.
- **Conecta todo en el chip.** Ethernet de clase terabit, enlaces serie de alta
  velocidad, PCIe Gen5, el motor de seguridad post-cuántica del chip, el tejido
  FPGA y el clúster de procesadores pueden ser entrada o salida. **El motor
  decide adónde va cada paquete.**
- **Conjunto completo de funciones de red.** Clasificación de paquetes,
  enrutamiento por prefijo más largo, control de acceso y filtrado, traducción
  de direcciones, túneles y manejo de etiquetas, multicast y réplica,
  estadísticas por flujo, medición y vigilancia de tráfico, colas de prioridad y
  conformado, y eventos de aprendizaje reportados al software de control.
- **A velocidad de línea, paquete a paquete.** Un paquete por ciclo de reloj
  de entrada y de salida, sostenido (medido en simulación); objetivo de diseño
  de cientos de gigabits por segundo por canal de procesamiento en el nodo de
  fabricación del chip, escalable hacia el terabit.
- **Cambia de opinión sin perder un paquete.** Los operadores añaden, cambian y
  quitan reglas de reenvío mientras el satélite transporta tráfico. Los flujos
  no afectados no lo notan.
- **Un enlace malo no tumba el nodo.** Si un enlace deja de aceptar datos, el
  motor retiene y luego descarta solo el tráfico de ese enlace, cuenta cada
  paquete descartado y mantiene todos los demás enlaces a velocidad completa.
- **Energía donde se necesita.** El motor solo gasta energía en el trabajo que un
  paquete realmente necesita. Una nueva técnica de ahorro, desarrollada en casa,
  atiende el tráfico que se repite, que es la mayor parte de los datos de un
  satélite. Se apaga solo cuando el tráfico se detiene y despierta al instante
  cuando vuelve.
- **Opcional por diseño.** Cada variante del chip puede incluir el motor,
  omitirlo o apagarlo. Una misión que no lo necesita no paga energía por él.
- **Fiable por construcción (siguiente fase).** La siguiente fase le da al
  motor la protección que necesita un chip espacial: detectará y corregirá
  errores en sus propias memorias, se comprobará a sí mismo mientras funciona y
  se reparará sin detener el tráfico. Esta fase aún no ha empezado; una variante
  tolerante a radiación y autorreparable está en la hoja de ruta, en línea con
  el resto de la familia HERCOSS Exxo A1.

## Subir un programa, cambiar la red

{{< fig "sdn-upload.es.svg" "Un programa P4 sube desde tierra; la constelación esquiva un enlace caído y pone primero el tráfico crítico. Ilustración del comportamiento previsto." >}}

Los mismos satélites, el mismo hardware, un comportamiento nuevo: un enlace
falla, el operador sube un programa nuevo y la constelación lo esquiva mientras
la telemetría y el telecomando mantienen su prioridad. **Lo que antes exigía un
satélite nuevo se convierte en una versión de software.**

## Qué significa para satélites y constelaciones

| Uso | Qué permite |
|---|---|
| **Enrutamiento entre satélites** | Cada satélite reenvía tráfico por la constelación, esquiva un enlace o satélite caído y da prioridad al tráfico crítico: telemetría, telecomando, comunicaciones de emergencia |
| **Manejo de datos de carga útil** | Los datos de los instrumentos se clasifican, filtran y priorizan a bordo, para que solo los datos valiosos usen el escaso enlace de bajada |
| **Enlaces seguros** | El tráfico pasa por el propio motor de seguridad post-cuántica del chip para túneles protegidos entre satélites y hacia tierra, sin hardware criptográfico externo |
| **Actualizar tras el lanzamiento** | Nuevos estándares y servicios para clientes añadidos años después de iniciada una misión, con una subida de programa |
| **Satélites multicliente** | Un satélite sirve a varios clientes con clases de tráfico aisladas y vigiladas y contabilidad exacta por cliente |
| **Observabilidad** | Contadores exactos por flujo e informes de eventos dan a los operadores una imagen en vivo de la red en órbita |
| **Segmento terreno** | El mismo chip sirve a estaciones terrenas y pasarelas, así espacio y tierra comparten un mismo comportamiento de red |

## Cifras clave

{{< fig "sdn-figs2.es.svg" "Cifras clave del motor. Cada número lleva su etiqueta: medido en simulación, resultado de ingeniería u objetivo de diseño." >}}

La tasa de paquetes se da por ciclo de reloj a propósito: la cifra en Gb/s
depende del reloj del chip final y sigue siendo un objetivo de diseño. El 25 %
se refiere al elemento de procesamiento principal, no al motor completo.

## Por qué Hercoss puede lograrlo

- **Forma parte de una familia de chips completa diseñada en casa:** un clúster
  de procesadores, una red en chip, Ethernet de clase terabit, PCIe Gen4/5, un
  controlador de memoria DDR4/DDR5 y seguridad post-cuántica. Ver el
  [HERCOSS Exxo A1](/es/projects/hercoss-exxo-a1/).
- **Varios de estos núcleos ya pasaron la validación en silicio con métodos
  propios en nuestro laboratorio:** la [red en chip](/es/projects/noc-512/), el
  [Ethernet de clase terabit](/es/projects/eth-1t6/), el
  [PCIe Gen4/5](/es/projects/pcie-g5/) y el
  [núcleo de seguridad post-cuántica](/es/projects/pq-lsl/), incluidas pruebas de
  estrés de una hora con cero errores.
- **El motor se diseñó junto con toda su cadena de software:** compilador,
  entorno de configuración y un modelo de referencia exacto. Los clientes
  reciben una solución completa, no solo hardware.

## Estado hoy

| Área | Estado |
|---|---|
| Arquitectura | **Completa** |
| Descripción de hardware del motor completo | **Completa,** en mejora continua |
| Cadena de software (compilador desde P4, runtime de configuración, modelo de referencia exacto) | Funcionando; ahora permite cambiar tablas con el motor en marcha |
| Campaña de ruteo y filtrado | **Pasa** |
| Campaña de control de tráfico | **Pasa** |
| Campaña de reconfiguración en vivo | **Pasa** |
| Campaña de congestión y recuperación | **Pasa** |
| Medición de rendimiento | **Un paquete por ciclo de reloj** (en simulación) |
| Modos de operación: paso directo, apagado y encendido, ahorro automático de energía | Campaña escrita, corriendo ahora |
| Protección contra efectos de la radiación | No iniciada (siguiente gran fase) |
| Integración con la red en chip del A1 | No iniciada |
| Silicio | Aún no. Solo simulación en esta etapa |

## Del prototipo a la producción

{{< fig "sdn-road2.es.svg" "Ocho fases desde la referencia ejecutable hasta estar listo para tape-out. Fases 1 y 2 hechas en simulación, fase 3 en curso." >}}

| Fase | Objetivo | Estado |
|---|---|---|
| 1. Arquitectura y referencia ejecutable | Definir el motor y su comportamiento exacto | **Hecho** |
| 2. Verificación funcional | Ruteo, control de tráfico, reconfiguración en vivo, congestión, rendimiento | **Hecho en simulación** |
| 3. Modos de operación y funciones restantes | Paso directo, secuencia de energía, ahorro automático, reinyección de paquetes, reporte de eventos bajo carga, varias entradas a tasa completa | En curso |
| 4. Fiabilidad para el espacio | Protección de errores de todas las memorias internas, autocomprobación continua, reparación automática, elementos de procesamiento de reserva, campañas de inyección de fallos | Siguiente |
| 5. Mínimo consumo posible | Medir la actividad bloque a bloque, apagar lo que un patrón de tráfico no usa | Planeado |
| 6. Integración en el chip | Conectado a la red en chip y a cada interfaz de comunicación del A1 | Planeado |
| 7. Validación en silicio | Motor corriendo en silicio, pruebas largas de estrés con cero paquetes perdidos o corruptos | Planeado |
| 8. Listo para tape-out | Verificación formal, firma, documentación, kit de software para clientes | Planeado |

**No es una demostración de laboratorio: es un motor de red de producción para la
infraestructura espacial de Europa.**

¿Le interesan las redes programables para su misión o constelación?
[adrian@hercoss.com](mailto:adrian@hercoss.com) ·
[Centro para inversores →](/es/invest/)
