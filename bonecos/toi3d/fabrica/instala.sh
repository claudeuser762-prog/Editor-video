#!/bin/bash
# Instala o que o estilo toi3d usa: Blender como modulo do Python, e o desenhista SVG do Node. Roda uma vez.
set -e
A="$(cd "$(dirname "$0")" && pwd)"; D="$A/../../fabrica/.deps/blender"
if [ ! -x "$D/bin/python" ]; then
  P=$(command -v python3.13 || true); mkdir -p "$(dirname "$D")"
  if [ -n "$P" ]; then "$P" -m venv "$D"; else command -v uv >/dev/null || pip install -q uv; uv venv -q --seed -p 3.13 "$D"; fi
fi
"$D/bin/python" -c "import bpy,numba,scipy,PIL" 2>/dev/null || "$D/bin/python" -m pip install -q "bpy==5.2.6" numpy scipy pillow numba
ldconfig -p | grep -q libEGL.so.1 || { apt-get update -qq; apt-get install -y -qq libegl1 libgl1-mesa-dri libegl-mesa0 libgles2 >/dev/null; }
[ -d "$A/../kit/biblioteca/base/node_modules" ] || (cd "$A/../kit/biblioteca/base" && npm install --silent --no-audit --no-fund)
echo pronto
