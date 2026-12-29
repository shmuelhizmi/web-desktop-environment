FROM public.ecr.aws/docker/library/python:3.13-slim
WORKDIR /app
RUN pip install --no-cache-dir flask==3.1.3
RUN python -c "import flask"
