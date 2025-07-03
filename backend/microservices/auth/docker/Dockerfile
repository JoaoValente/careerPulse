FROM golang:1.23-alpine AS builder

WORKDIR /app

# Copy go mod files
COPY go.mod go.sum ./
RUN go mod download

# Copy shared clients
COPY shared/ ./shared/

# Copy auth service
COPY microservices/auth/ ./microservices/auth/

# Build the application
RUN go build -o auth ./microservices/auth/main.go

# Final stage
FROM alpine:latest

RUN apk --no-cache add ca-certificates

WORKDIR /root/

COPY --from=builder /app/auth .

CMD ["./auth"]
