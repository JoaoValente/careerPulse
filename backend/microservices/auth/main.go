package main

import (
	"encoding/json"
	"log"
	"os"

	"backend/shared/clients"
	"backend/microservices/auth/api/models"
	"backend/microservices/auth/api/services"

	"github.com/joho/godotenv"
)

func main() {
	// Load environment variables
	if err := godotenv.Load(); err != nil {
		log.Println("No .env file found")
	}

	// Initialize MongoDB client
	mongoURI := getEnv("MONGO_URI", "mongodb://localhost:27017")
	dbName := getEnv("DB_NAME", "cvmatcher")
	
	_, err := clients.NewMongoClient(mongoURI, dbName)
	if err != nil {
		log.Fatalf("Failed to connect to MongoDB: %v", err)
	}

	// Initialize RabbitMQ client
	rabbitURI := getEnv("RABBITMQ_URI", "amqp://guest:guest@localhost:5672/")
	rabbitClient, err := clients.NewRabbitMQClient(rabbitURI)
	if err != nil {
		log.Fatalf("Failed to connect to RabbitMQ: %v", err)
	}

	// Initialize auth service
	jwtSecret := getEnv("JWT_SECRET", "your-secret-key")
	authService := services.NewAuthService(jwtSecret)

	// Declare exchange and queue
	err = rabbitClient.DeclareExchange("auth_exchange", "topic")
	if err != nil {
		log.Fatalf("Failed to declare exchange: %v", err)
	}

	err = rabbitClient.DeclareQueue("auth_queue")
	if err != nil {
		log.Fatalf("Failed to declare queue: %v", err)
	}

	// Start consuming messages
	err = rabbitClient.ConsumeMessages("auth_queue", func(body []byte) error {
		return handleAuthMessage(body, authService)
	})
	if err != nil {
		log.Fatalf("Failed to start consuming: %v", err)
	}

	log.Println("Auth service started, waiting for messages...")
	select {} // Keep the service running
}

func handleAuthMessage(body []byte, authService *services.AuthService) error {
	var message struct {
		Type string          `json:"type"`
		Data json.RawMessage `json:"data"`
	}

	if err := json.Unmarshal(body, &message); err != nil {
		return err
	}

	switch message.Type {
	case "user.register":
		var user models.User
		if err := json.Unmarshal(message.Data, &user); err != nil {
			return err
		}
		return authService.RegisterUser(&user)

	case "user.login":
		var credentials struct {
			Email    string `json:"email"`
			Password string `json:"password"`
		}
		if err := json.Unmarshal(message.Data, &credentials); err != nil {
			return err
		}
		_, err := authService.LoginUser(credentials.Email, credentials.Password)
		return err
	}

	return nil
}

func getEnv(key, defaultValue string) string {
	if value := os.Getenv(key); value != "" {
		return value
	}
	return defaultValue
}
