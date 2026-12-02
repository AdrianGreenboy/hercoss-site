---
title: "Diseño HDL: VHDL, Verilog y SystemVerilog"
course: hdl
weight: 1
summary: "Doce lecciones desde \"qué es una puerta lógica\" hasta diseñar hardware que sobrevive a la radiación. Aprendes los tres lenguajes de descripción de hardware que se usan en la industria lado a lado, para poder leer y escribir cualquiera de ellos."
---

**Para quién es:** para cualquier persona que quiera entender cómo se diseñan
los chips. No necesitas conocimientos de electrónica. Si has escrito un poco de
código en cualquier lenguaje ayuda, pero no es necesario; de todas formas, la
lección 1 explica por qué el código de hardware funciona distinto al software.

**Qué sabrás hacer al terminar:** describir circuitos combinacionales y
secuenciales, máquinas de estados, memorias y pipelines; escribir testbenches
que los comprueben; pasar datos de forma segura entre dominios de reloj, y
proteger un diseño contra la radiación con redundancia modular triple, códigos
correctores de errores e inyección de fallos.

**Las herramientas:** cada ejemplo compila sin advertencias en **GHDL**
(VHDL-2008) e **Icarus Verilog** (`-g2012`), los simuladores libres que usamos, y
las formas de onda que ves las produjeron ellos.
