# Curso de antenas: de la corriente alterna al PCB

Curso en español, interactivo y pensado para leerse en el teléfono. Va desde circuitos de corriente alterna hasta antenas en PCB y guías de onda. Cada número trae su origen: calculado paso a paso, simulado en NEC2 o medido.

**Leerlo:** https://wero1414.github.io/antenas/

## Estructura

| Carpeta | Contenido |
|---|---|
| `src/contenido.html` | Texto del curso (capítulos con `<h2 id="cN">`, fórmulas en MathML) |
| `src/parts.py` | Estilos, calculadoras y simulaciones animadas (JS) |
| `src/*.json` | Resultados de NEC2 que usan las simulaciones |
| `src/build.py` | Arma `docs/index.html` |
| `sim/` | Scripts de NEC2 (necpp) que generan los JSON |
| `tools/match_dual.py` | Optimizador de red de adaptación de 4 elementos para dos bandas |
| `src/editor/` | Editor de antenas: solver de momentos (`mom.js`) e interfaz |
| `docs/` | Sitio publicado con GitHub Pages (`index.html` curso, `editor.html` editor) |

## Reconstruir

```sh
pip install necpp numpy scipy     # solo para regenerar simulaciones
cd sim && python3 dipolo.py && python3 cables_abiertos.py && python3 reflector.py && cd ..
python3 src/build.py
```

## Pendiente

- Referencia bibliográfica para cada afirmación que no sea un cálculo o una simulación del propio curso.
- Verificar o quitar los valores marcados `[sin verificar]`.
- Editor: uniones entre trazos (formas en T), efecto del FR-4, placa reflectora finita.

## Licencia

- Texto, figuras y datos: [CC BY-SA 4.0](LICENSE-contenido.md)
- Código (`src/*.py`, `sim/`, `tools/`, JS de las simulaciones): [MIT](LICENSE)
