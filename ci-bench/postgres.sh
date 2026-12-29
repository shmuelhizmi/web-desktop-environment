#!/usr/bin/env bash
# Runs a fixed number of transactions against Postgres in Docker.
set -euo pipefail

docker run -d --name bench-pg -e POSTGRES_PASSWORD=bench public.ecr.aws/docker/library/postgres:17-alpine
trap 'docker rm -f bench-pg >/dev/null' EXIT

# TCP only answers once the first-time setup is over.
for _ in $(seq 1 60); do
  docker exec bench-pg pg_isready -q -h 127.0.0.1 -U postgres && break
  sleep 0.5
done

docker exec bench-pg pgbench -U postgres -h 127.0.0.1 -i -s 10 -q postgres
docker exec bench-pg pgbench -U postgres -h 127.0.0.1 -c 8 -j 2 -t 1500 postgres
