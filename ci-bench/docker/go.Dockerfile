FROM public.ecr.aws/docker/library/golang:1.25-alpine AS build
WORKDIR /src
COPY main.go .
RUN go mod init bench && CGO_ENABLED=0 go build -o /server .

FROM scratch
COPY --from=build /server /server
ENTRYPOINT ["/server"]
