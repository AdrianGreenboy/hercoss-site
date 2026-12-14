---
title: "Familia de núcleos IP"
layout: article
weight: 13
estado: "La mayoría de los núcleos validados en silicio FPGA · En camino a ser el Exxo A1"
summary: "La biblioteca propia de bloques de hardware de Hercoss, escrita en VHDL-2008: un procesador RISC-V de 128 bits, una red en chip que se repara sola, un núcleo Ethernet de 1.6 Tb/s, un controlador de memoria DDR4 / DDR5 que se repara solo, un controlador PCI Express, IA, RF, buses espaciales y criptografía post-cuántica. La mayoría ya están validados en silicio FPGA; juntos se convierten en el HERCOSS Exxo A1."
datos:
  - "VHDL-2008"
  - "Simulación + hardware real"
  - "Interfaces AXI4 completas"
  - "47 de los 67 controladores del A1"
seotitle: "Núcleos IP espaciales: SpaceWire, MIL-STD-1553, CAN, Ethernet, PQC — Hercoss"
---

## Los núcleos principales, noviembre de 2026

{{< stats >}}
{{< stat "129 MB/s" "RV128IMAC: SHA-3 en hardware desde Linux sin driver, ~140× el software" >}}
{{< stat "≈ 289,000 M" "NOC_512: ráfagas AXI4 en una hora en silicio con todas las protecciones, mientras un nodo se mataba 405,476 veces: cero errores, 0 palabras perdidas" >}}
{{< stat "0" "ETH_1T6: tramas con tiempo erróneo, el tiempo de las 312,800 millones de tramas por hora verificado en hardware en silicio, marcas exactas con FEC" >}}
{{< stat "139 MHz" "DDRC_72: un controlador para DDR4 y DDR5, 3.5× más rápido que su primera versión mientras bajaba del 97 % al 59 % de la FPGA (síntesis)" >}}
{{< /stats >}}

| Núcleo | Qué hace | Último resultado | Estado | Página |
|---|---|---|---|---|
| **RV128IMAC** | Procesador RISC-V de 128 bits, los 16 núcleos del A1 | Procesador RISC-V de 128 bits: corre como RV128, RV64 o dos CPUs RV64; Linux 6.6 SMP, coma flotante IEEE-754 simple y doble en silicio (140/140 programas, más de 66 M de vectores bit a bit); reloj del prototipo de 60 a 75 MHz el 9 dic, cerca de un 17 % más de rendimiento; llamadas entre núcleos en 1.35 µs; SHA-3 en hardware hasta 129 MB/s desde Linux; instrucciones post-cuánticas de retículos en silicio: decapsulación ML-KEM-1024 de 153.4 a 9.35 ms en cuatro días (16×). | Validado en FPGA | [Ver](/es/projects/rv128imac/) |
| **Anillo de núcleos** | Núcleos y aceleradores se llaman directamente | Anillo de 17 estaciones en silicio a plena carga: ~9 M de mensajes por corrida, 0 errores; el software fija la prioridad en ejecución, trabajo crítico un 36 % antes; desde el 2 dic, 1.9× el tráfico, y con una cuota garantizada por software el trabajo crítico sigue siendo entre un 17 y un 20 % más rápido | Validado en FPGA (17 estaciones) | [Ver](/es/projects/rv128imac/#priority) |
| **NOC_512** | Red en chip AXI4 de 512 bits que se repara sola | Red en chip AXI4 de 512 bits que se repara sola, con planos de paquetes y de flujo. Nunca bloquearse, probado en silicio (9 dic): 36 de 36 casos de slave bloqueado aislados en cerca de 1 ms, ningún master esperando. Una hora con todas las protecciones: ≈ 289 mil millones de ráfagas AXI4, 0 errores, 405,476 nodos matados curados en 150–157 ciclos. Control del router demostrado formalmente. | Validado en FPGA (2 × 2) | [Ver](/es/projects/noc-512/) |
| **Motor de redes P4** | Motor de procesamiento de paquetes P4 reprogramable para satélites y constelaciones: enrutamiento, seguridad y prioridades cambiados por subida de software | Simulación del sistema completo; cada paquete y estadística comparados con un modelo de referencia exacto | En desarrollo; la validación en silicio sigue | [Ver](/es/projects/programmable-networking/) |
| **ETH_1T6** | Ethernet de 1.6 Tb/s: MAC, PCS, FEC, alineación de carriles | Núcleo Ethernet de 1.6 Tb/s: MAC, PCS, FEC Reed–Solomon y tiempo de precisión IEEE 1588 en un diseño para puertos de 200G a 1.6T. En silicio en nuestro laboratorio: 312,800 millones de tramas por hora sin ninguna mala, reloj transparente y Sync de grandmaster de un paso a velocidad de línea, hora del día enganchada a un reloj de hardware de 15 fs hasta el último bit; ancho completo de 1.6 Tb/s verificado en simulación. | Validado en FPGA (a escala + estructura de 16 carriles) | [Ver](/es/projects/eth-1t6/) |
| **DDRC_72** | Controlador de memoria DDR4 y DDR5, hasta 128 GiB, versión rad-hard que se repara sola | Un controlador de memoria DDR4 y DDR5, hasta 128 GiB (64 + 8 bits de ECC), versiones COTS y rad-hard desde un solo código. v0.8.2 publicada el 10 dic: 18× menos lecturas para limpiar un impacto de partícula, cada fallo inyectado reparado, regresión completa con 0 violaciones de timing JEDEC; 139 MHz en síntesis FPGA con el 59 % del dispositivo. | Simulación y síntesis FPGA; v0.8.2 publicada | [Ver](/es/projects/ddrc-72/) |
| **PCIE_G5** | Núcleo PCI Express Gen4/Gen5, variantes COTS y tolerante a radiación desde un código; toda la pila escrita desde cero | Núcleo PCI Express Gen4/Gen5 propio en una variante COTS y una tolerante a radiación desde un solo código. Trece días después de la primera línea: 2802.2 MB/s en silicio a 16 GT/s en cuatro carriles, paquetes pequeños +47 % en dos días, 253,300 millones de palabras comprobadas en diez minutos sin ninguna errónea. Diseñado para Gen4 y Gen5; pruebas de cumplimiento planeadas. | Validado en FPGA | [Ver](/es/projects/pcie-g5/) |
| **PQ_LSL** | Nodo de seguridad post-cuántica: oculta las claves del chip, comprueba cada paso y repara perturbaciones por radiación con una sola estructura (ML-KEM-1024, ML-DSA-87, SLH-DSA) | Nodo de seguridad post-cuántica: oculta las claves del chip, comprueba cada paso y repara las perturbaciones por radiación con una sola estructura. v0.17.4 en silicio a 250 MHz: decapsulación ML-KEM-1024 protegida en 2.86 ms, 35/35 vectores ACVP de NIST coinciden, 1.57 M fallos inyectados reparados en una hora, ninguno escapado. Análisis de patente en curso. | En silicio (prototipo FPGA) | [Ver](/es/projects/pq-lsl/) |
| **NPU + acelerador AOCS** | IA a bordo y control de actitud | 0.333 ms por imagen; MPC de 70 × 70 idéntico bit a bit de la simulación al silicio | Validado en FPGA | [Ver](/es/projects/onboard-ai/) |
| **Front-end de RF + cadena ADC** | Radio definida por software y ADC de alta resolución | DDC/DUC idéntico bit a bit en seis dominios; ~16.4–18.9 bits efectivos | Validado en FPGA | [Ver](/es/projects/rf/) |
| **SerDes, Ethernet 25G/40G, PTP** | Enlaces de alta velocidad | Enlace de 103 Gb/s, 0 errores en 1 h; 40GbE contra una NIC comercial | Validado en FPGA | [Ver](/es/projects/high-speed-links/) |
| **Tejido eFPGA propio** | La lógica reconfigurable del A1 | Funciona dentro de una FPGA; el layout en 130 nm pasa la revisión previa al tape-out de IHP | Validado en FPGA · GDS listo | [Ver](/es/projects/efpga-fabric/) |

## Qué es un núcleo IP

Los chips no se diseñan desde una hoja en blanco cada vez. Se ensamblan a partir
de **núcleos IP**: bloques de hardware autónomos y reutilizables, cada uno con
una tarea, como un puerto Ethernet o un procesador. Hercoss construye y mantiene
su propia familia, así que el Exxo A1 se ensambla con bloques que la empresa
entiende y controla por completo.

## El catálogo

Filtre por categoría. Cada núcleo muestra su estado y el papel que tiene en el
Exxo A1. "Validado en FPGA" significa que pasó en hardware real; "En la familia
IP" significa que forma parte de la biblioteca y está planeado para el chip.

{{< cores >}}

## Del núcleo IP al chip

En el [HERCOSS Exxo A1](/es/projects/hercoss-exxo-a1/), estos núcleos se
convierten en **47 de los 67 controladores periféricos fijos del chip**: 10
SpaceWire, 5 MIL-STD-1553, 10 CAN, 5 UART, 5 I²C, 5 I³C, 5 SPI y 2 SD, todos
construidos con IP ya validado en FPGA. El [RV128IMAC](/es/projects/rv128imac/)
se convierte en los dieciséis procesadores del chip, unidos por su propio
anillo; los núcleos SerDes, PCS, MAC y PTP y [ETH_1T6](/es/projects/eth-1t6/)
son su Ethernet de hasta 1.6 Tb/s; [NOC_512](/es/projects/noc-512/) es la red
que se repara sola y que los conecta a todos; [DDRC_72](/es/projects/ddrc-72/) es su controlador de memoria que se repara solo, para DDR4 y DDR5, con todas sus funciones y validado en simulación, con la validación en silicio como siguiente paso; y [PCIE_G5](/es/projects/pcie-g5/), el miembro más nuevo, iniciado el 27 de noviembre de 2026, se convierte en sus tres puertos PCIe Gen5 x16.

Cada núcleo se está revisando ahora para el chip, con una convención común de
registros e interfaces AXI4 completas, y con funciones de vuelo como el borrado
de claves post-cuánticas.

## Cómo se valida un núcleo

1. **Simulación contra modelos de referencia.** Una regresión por capas ejecuta
   cada núcleo junto a modelos de software escritos en Python y compara cada
   resultado automáticamente. Los procesadores se revisan instrucción por
   instrucción.
2. **Síntesis y timing** en la FPGA objetivo.
3. **Hardware real.** El núcleo se integra en una FPGA en nuestro laboratorio y las mismas
   pruebas corren en la placa, cada una reportando si pasa o falla. Donde
   existe un estándar, el núcleo también se prueba contra equipo comercial,
   como el MAC Ethernet de 40G contra una tarjeta de red comercial.

"Validado en FPGA" en este sitio significa que pasó el tercer paso.

{{< detalle "¿Las pruebas en hardware encontraron errores que la simulación no vio?" >}}
Sí, y para eso se hacen. Ejemplos: un comportamiento de la herramienta de
síntesis que cambió en silencio una tabla de búsqueda en la FPGA, un carril que
a veces no se enganchaba tras un reinicio del transceptor y un reinicio durante
una transferencia de memoria que podía colgar la placa. Cada uno tiene ahora una
prueba que lo detecta.
{{< /detalle >}}

## Código fuente

El código fuente está disponible para socios y clientes bajo solicitud:
[adrian@hercoss.com](mailto:adrian@hercoss.com).
