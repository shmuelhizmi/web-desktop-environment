FROM public.ecr.aws/docker/library/node:24-alpine
WORKDIR /app
RUN npm init -y && npm install --no-audit --no-fund express@5.3.0 typescript@5
RUN node -e "require('express')" && npx tsc --version
