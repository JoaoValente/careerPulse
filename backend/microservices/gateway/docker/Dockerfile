FROM golang:1.23-alpine AS builder

WORKDIR /app

# Copy go mod files
COPY go.mod go.sum ./
RUN go mod download

# Copy shared clients
COPY shared/ ./shared/

# Copy gateway service
COPY microservices/gateway/ ./microservices/gateway/

# Build the application
RUN go build -o gateway ./microservices/gateway/main.go

# Final stage
FROM alpine:latest

RUN apk --no-cache add ca-certificates

WORKDIR /root/

COPY --from=builder /app/gateway .

EXPOSE 8080

CMD ["./gateway"]
