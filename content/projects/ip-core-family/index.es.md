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
{{< stat "780 M+" "ETH_1T6: palabras de código por el receptor 1.6T completo en emulación, cero errores silenciosos" >}}
{{< stat "139 MHz" "DDRC_72: un controlador para DDR4 y DDR5, 3.5× más rápido que su primera versión mientras bajaba del 97 % al 58 % de la FPGA (síntesis)" >}}
{{< /stats >}}

| Núcleo | Qué hace | Último resultado | Estado | Página |
|---|---|---|---|---|
| **RV128IMAC** | Procesador RISC-V de 128 bits, los 16 núcleos del A1 | Linux 6.6 SMP; llamadas entre CPUs en 1.35 µs; SHA-3 a 129 MB/s sin driver; coma flotante IEEE-754 (F + D) en silicio, 140/140 programas; capacidad del anillo que sigue al tráfico, −20 % de tiempo a plena carga en silicio (la simulación predijo 19 %) | Validado en FPGA | [Ver](/es/projects/rv128imac/) |
| **Anillo de núcleos** | Núcleos y aceleradores se llaman directamente | Anillo de 17 estaciones en silicio a plena carga: ~9 M de mensajes por corrida, 0 errores; el software fija la prioridad en ejecución, trabajo crítico un 36 % antes; desde el 2 dic, 1.9× el tráfico, y con una cuota garantizada por software el trabajo crítico sigue siendo entre un 17 y un 20 % más rápido | Validado en FPGA (17 estaciones) | [Ver](/es/projects/rv128imac/#priority) |
| **NOC_512** | Red en chip AXI4 de 512 bits que se repara sola | ≈ 289 mil millones de ráfagas AXI4 y 161 mil millones de paquetes de stream en una hora con todas las protecciones, 405,476 nodos matados, cada curación en 150–161 ciclos, 0 errores; control del router demostrado formalmente; lógica sin bloqueos en el silicio a 255 MHz | Validado en FPGA (2 × 2) | [Ver](/es/projects/noc-512/) |
| **ETH_1T6** | Ethernet de 1.6 Tb/s: MAC, PCS, FEC, alineación de carriles | Silicio: funciones MAC de producción (estadísticas, filtrado, PAUSE/PFC, señalización de fallas), todas las pruebas pasadas; 312.8 mil millones de tramas en una hora por cable externo, 0 errores; 16 carriles a 326.4 Gb/s, 1.08 billones de palabras, 0 diferencias. Emulación: receptor 1.6T completo, más de 780 millones de palabras de código, 0 errores silenciosos | Validado en FPGA (a escala + estructura de 16 carriles) | [Ver](/es/projects/eth-1t6/) |
| **DDRC_72** | Controlador de memoria DDR4 y DDR5, hasta 128 GiB, versión rad-hard que se repara sola | v0.7.0: 139.3 MHz en el 58 % de la FPGA (3.5× la primera versión); dos carriles DDR5 independientes, espejado, reparación en campo; 0 violaciones de timing JEDEC; 9 candidatos a invención | Simulación y síntesis FPGA | [Ver](/es/projects/ddrc-72/) |
| **PCIE_G5** | PCI Express diseñado para Gen1 a Gen5 (2.5–32 GT/s), 1–16 carriles, COTS y rad-hard; toda la pila escrita desde cero | Silicio, 4 × 16 Gb/s: una función PCIe que funciona, encontrada y configurada por un host por el enlace real; 137.9 mil millones de palabras comprobadas en diez minutos, 0 erróneas; +40 % de rendimiento tras perfilar su propio pipeline en silicio; 2,111,789 interrupciones MSI, 0 erróneas; seis funciones de fiabilidad medidas en silicio (análisis de patente en curso). 214 / 214 corridas de simulación | Función PCIe que funciona en FPGA (4 carriles, velocidad Gen4) + simulación | [Ver](/es/projects/pcie-g5/) |
| **PQ_LSL** | Nodo de seguridad post-cuántica: ML-KEM-1024, ML-DSA-87, SLH-DSA en una arquitectura de hardware donde cuatro carriles hacen el trabajo de seis, contra la radiación y el análisis de canales laterales a la vez | FPGA, 250 MHz: la aritmética de un descifrado ML-KEM-1024 desde un secreto protegido hasta el mensaje, 256 de 256 bits coincidieron en la placa; fuente aleatoria en el chip para las máscaras (pruebas de salud SP 800-90B, 0.82 – 0.91 bit/muestra medidos, 44 millones de resiembras por núcleo en una hora sin alarmas de salud); 0 datos equivocados en cada prueba de una hora completada; barrido, NTT, sumas y productos en tiempo constante. En análisis de patente | Corre en FPGA | [Ver](/es/projects/pq-lsl/) |
| **NPU + acelerador AOCS** | IA a bordo y control de actitud | 0.333 ms por imagen; MPC de 70 × 70 idéntico bit a bit de la simulación al silicio | Validado en FPGA | [Ver](/es/projects/onboard-ai/) |
| **Front-end de RF + cadena ADC** | Radio definida por software y ADC de alta resolución | DDC/DUC idéntico bit a bit en seis dominios; ~16.4–18.9 bits efectivos | Validado en FPGA | [Ver](/es/projects/rf/) |
| **SerDes, Ethernet 25G/40G, PTP** | Enlaces de alta velocidad | Enlace de 103 Gb/s, 0 errores en 1 h; 40GbE contra una NIC comercial | Validado en FPGA | [Ver](/es/projects/high-speed-links/) |
| **Tejido eFPGA propio** | La lógica reconfigurable del A1 | Funciona dentro de un Versal; el layout en 130 nm pasa la revisión previa al tape-out de IHP | Validado en FPGA · GDS listo | [Ver](/es/projects/efpga-fabric/) |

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
3. **Hardware real.** El núcleo se integra en una FPGA AMD Versal y las mismas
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
