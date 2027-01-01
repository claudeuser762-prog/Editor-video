#!/bin/bash
# instala_copia.sh DEPS : visao, leitura de texto e separacao de audio, dentro do mesmo ambiente da voz
set -e
bash "$(dirname "$0")/instala_voz.sh" "$1"
cd "$1"; [ -f copia.pronta ] && exit 0
uv pip install -q -p voz --torch-backend cpu torch==2.8.0 torchaudio==2.8.0 numpy==2.2.6 onnxruntime==1.22.1 opencv-python-headless==4.12.0.88 pillow scipy julius einops openunmix dora-search pyyaml tqdm lameenc
uv pip install -q -p voz --no-deps demucs==4.0.1 rapidocr-onnxruntime==1.4.4
uv pip install -q -p voz pyclipper shapely six
uv pip uninstall -q -p voz opencv-python 2>/dev/null || true
voz/bin/python -c "import cv2,torch;from rapidocr_onnxruntime import RapidOCR;from demucs.pretrained import get_model;RapidOCR();get_model('htdemucs')"
touch copia.pronta
