---
build:
  publishResources: false
title: "Redes programables en órbita"
layout: article
weight: 10
estado: "En simulación del sistema completo · cada paquete y estadística comparados con un modelo de referencia exacto · siguiente hito: validación en silicio en nuestro laboratorio"
hidecover: true
seotitle: "Redes programables en órbita – HERCOSS Exxo A1 | Hercoss"
summary: "Hercoss integra un motor de procesamiento de paquetes P4 reprogramable en su chip espacial europeo, para que satélites y constelaciones cambien su enrutamiento, seguridad y prioridades con una subida de software."
keywords: ["redes espaciales", "enrutamiento de constelaciones", "P4", "SDN en el espacio", "enlaces entre satélites", "chip espacial europeo", "SoC tolerante a radiación"]
datos:
  - "Reprogramable en órbita con P4, por subida de software"
  - "Cualquier interfaz del chip de entrada, cualquiera de salida"
  - "Meta: un paquete por ciclo de reloj, de extremo a extremo"
  - "Meta: cientos de Gb/s por canal de procesamiento, escalable hacia Tb/s"
  - "Hoy en simulación del sistema completo; después, validación en silicio"
---

{{< stats >}}
{{< stat "1 / ciclo" "paquete por ciclo de reloj, de extremo a extremo (meta de diseño)" >}}
{{< stat "100s Gb/s" "por canal de procesamiento, escalable hacia el terabit (meta de diseño)" >}}
{{< stat "En órbita" "nuevas reglas de enrutamiento, seguridad y prioridad por subida de software, sin cambiar hardware" >}}
{{< stat "0" "atajos de laboratorio: el motor completo está escrito para producción, con toda su cadena de software" >}}
{{< /stats >}}

{{< aviso "Estado: simulación del sistema completo" >}}
Este motor corre hoy en simulación del sistema completo, donde cada paquete de
salida y cada estadística se comparan con un modelo de referencia exacto. Aún no
ha corrido en silicio: la validación en silicio en nuestro laboratorio es el
siguiente hito. Todas las cifras de esta página son metas de diseño, no
resultados.
{{< /aviso >}}

**La red dentro del satélite se vuelve software.** Un motor de procesamiento de
paquetes en hardware, reprogramable, integrado en el HERCOSS Exxo A1, para que
satélites y constelaciones cambien cómo enrutan, protegen y priorizan los datos
con una subida de software en lugar de hardware nuevo.

{{< fig "sdn-hero.es.svg" "Una constelación es una red: cada satélite reenvía tráfico a sus vecinos y a tierra. Con el HERCOSS Exxo A1 a bordo, el comportamiento de reenvío se vuelve software." >}}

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
- **A velocidad de línea, paquete a paquete.** Diseñado para manejar un paquete
  por ciclo de reloj; meta de diseño de cientos de gigabits por segundo por
  canal de procesamiento en el nodo de proceso del chip, escalable hacia el
  terabit.
- **Energía donde se necesita.** El motor solo gasta energía en el trabajo que un
  paquete realmente necesita. Una nueva técnica de ahorro, desarrollada en casa,
  atiende el tráfico que se repite, que es la mayor parte de los datos de un
  satélite. Se apaga solo cuando el tráfico se detiene y despierta al instante
  cuando vuelve.
- **Opcional por diseño.** Cada variante del chip puede incluir el motor,
  omitirlo o apagarlo. Una misión que no lo necesita no paga energía por él.
- **Hecho para el espacio.** Una variante tolerante a radiación forma parte del
  plan, en línea con el resto de la familia HERCOSS Exxo A1 (misiones GEO e
  interplanetarias, 10 años, de −55 °C a +125 °C).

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

## Cifras clave: metas de diseño

{{< fig "sdn-targets.es.svg" "Cifras clave del motor. Todas son metas de diseño." >}}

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

| Parte | Estado |
|---|---|
| Arquitectura | **Completa** |
| Descripción de hardware del motor completo | **Completa,** escrita para producción: todas las funciones, sin atajos de laboratorio |
| Cadena de software | Compilador desde P4, entorno de configuración y modelo de referencia exacto funcionando; ya procesan un programa de referencia completo de router con cortafuegos |
| Verificación | Regresión de simulación del sistema completo en curso: cada paquete de salida y cada estadística comparados con el modelo de referencia |
| Siguiente hito | **Validación en silicio en nuestro laboratorio** |

## Del prototipo a la producción

{{< fig "sdn-road.es.svg" "Siete fases desde la referencia ejecutable hasta estar listo para fabricación. Fase 1 hecha, fase 2 en curso." >}}

| Fase | Objetivo | Qué significa "hecho" |
|---|---|---|
| 1. Arquitectura y referencia ejecutable | Definir el motor y su comportamiento exacto | **Hecho** |
| 2. Simulación del sistema completo | Tráfico aleatorio, estrés, contrapresión, muchas semillas | Cada paquete y estadística coincide con la referencia (**en curso**) |
| 3. Integración en el chip | Conectado a la red en chip y a cada interfaz de comunicación del A1 | Tráfico de extremo a extremo entre interfaces reales en simulación |
| 4. Validación en silicio en nuestro laboratorio | El motor corriendo en silicio | Autoprueba superada y pruebas largas de estrés sin paquetes perdidos ni corruptos |
| 5. Endurecimiento para producción | Protección de todas las memorias internas contra errores, autocomprobación continua, variante tolerante a radiación | Campañas de inyección de fallos: cada error detectado o corregido |
| 6. Funciones de vuelo | Actualizaciones de programa sin cortar el tráfico, telemetría de red en banda, terabit multicanal, balanceo de carga | Funciones de un switch programable de grado comercial |
| 7. Listo para fabricación | Verificación formal, firma, documentación, SDK para clientes | Listo para fabricarse en el HERCOSS Exxo A1 |

**No es una demostración de laboratorio: es un motor de red de producción para la
infraestructura espacial de Europa.**

¿Le interesan las redes programables para su misión o constelación?
[adrian@hercoss.com](mailto:adrian@hercoss.com) ·
[Centro para inversores →](/es/invest/)
