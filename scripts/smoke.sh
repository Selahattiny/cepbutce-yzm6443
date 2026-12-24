#!/bin/sh
set -eu
docker build -t cepbutce:test .
id=$(docker run -d -p 127.0.0.1::3000 cepbutce:test)
trap 'docker rm -f "$id" >/dev/null' EXIT
url=http://$(docker port "$id" 3000/tcp)
curl -fsS --retry 6 --retry-all-errors --retry-delay 1 "$url/health" | grep -q '"ok"'
docker ps --filter "id=$id"
curl -fsS "$url/metrics"
docker logs "$id"
