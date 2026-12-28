FROM node:22-bookworm-slim AS motor
WORKDIR /m
COPY motor/package.json motor/package-lock.json ./
RUN npm ci

FROM python:3.12-slim-bookworm
RUN apt-get update && apt-get install -y --no-install-recommends ffmpeg chromium build-essential cmake libgomp1 && rm -rf /var/lib/apt/lists/*
COPY --from=motor /usr/local/bin/node /usr/local/bin/node
WORKDIR /srv/nexus
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
COPY --from=motor /m/node_modules motor/node_modules
# /dados guarda vídeos, memória e modelos: monte um disco permanente aqui.
ENV IA_DADOS=/dados IA_MODELOS=/dados/modelos IA_CHROME=/usr/bin/chromium
VOLUME /dados
EXPOSE 8000
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000", "--proxy-headers"]
