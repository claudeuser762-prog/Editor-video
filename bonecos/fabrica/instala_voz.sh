#!/bin/bash
# instala a voz (uma vez): instala_voz.sh PASTA_DEPS
set -e; cd "$1"; [ -f voz.pronta ] && exit 0
command -v uv >/dev/null || pip install -q uv
R=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
for f in kokoro-v1.0.onnx voices-v1.0.bin; do ( [ -s $f ] || { curl -sfL --retry 4 -o $f.t $R/$f && mv $f.t $f; } ) & done
uv venv -q --clear -p 3.12 voz
uv pip install -q -p voz --torch-backend cpu torch==2.8.0 kokoro-onnx==0.7.0 soundfile==0.14.0 "misaki[en]==0.9.4" faster-whisper==1.2.1 spacy==3.8.21 numpy==2.2.6 onnxruntime==1.22.1 https://github.com/explosion/spacy-models/releases/download/en_core_web_sm-3.8.0/en_core_web_sm-3.8.0-py3-none-any.whl
voz/bin/python -c "from faster_whisper import WhisperModel;WhisperModel('small.en',device='cpu',compute_type='int8')"
wait; [ "$(stat -c%s kokoro-v1.0.onnx)" -gt 300000000 ] && [ "$(stat -c%s voices-v1.0.bin)" -gt 20000000 ]; touch voz.pronta
