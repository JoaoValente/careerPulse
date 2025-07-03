FROM golang:1.23-alpine AS builder

WORKDIR /app

# Copy go mod files
COPY go.mod go.sum ./
RUN go mod download

# Copy shared clients
COPY shared/ ./shared/

# Copy job service
COPY microservices/job/ ./microservices/job/

# Build the application
RUN go build -o job ./microservices/job/main.go

# Final stage
FROM alpine:latest

RUN apk --no-cache add ca-certificates

WORKDIR /root/

COPY --from=builder /app/job .

CMD ["./job"]
