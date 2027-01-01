#!/bin/bash
# Acha o Blender e repassa os argumentos. Em outro lugar: export BLENDER="/caminho/do/blender"
if [ -z "$BLENDER" ]; then
  for b in "/c/Program Files/Blender Foundation"/*/blender.exe /Applications/Blender.app/Contents/MacOS/Blender "$(command -v blender)"; do [ -x "$b" ] && BLENDER="$b"; done
fi
[ -z "$BLENDER" ] && { echo "Error: Blender nao encontrado; defina a variavel BLENDER" >&2; exit 1; }
exec "$BLENDER" "$@"
