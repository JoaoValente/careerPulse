package main

import (
	"encoding/json"
	"log"
	"os"

	"backend/shared/clients"
	"backend/microservices/cv/api/models"
	"backend/microservices/cv/api/services"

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

	// Initialize CV service
	cvService := services.NewCVService()

	// Declare exchange and queue
	err = rabbitClient.DeclareExchange("cv_exchange", "topic")
	if err != nil {
		log.Fatalf("Failed to declare exchange: %v", err)
	}

	err = rabbitClient.DeclareQueue("cv_queue")
	if err != nil {
		log.Fatalf("Failed to declare queue: %v", err)
	}

	// Start consuming messages
	err = rabbitClient.ConsumeMessages("cv_queue", func(body []byte) error {
		return handleCVMessage(body, cvService)
	})
	if err != nil {
		log.Fatalf("Failed to start consuming: %v", err)
	}

	log.Println("CV service started, waiting for messages...")
	select {} // Keep the service running
}

func handleCVMessage(body []byte, cvService *services.CVService) error {
	var message struct {
		Type string          `json:"type"`
		Data json.RawMessage `json:"data"`
	}

	if err := json.Unmarshal(body, &message); err != nil {
		return err
	}

	switch message.Type {
	case "cv.create":
		var cv models.CV
		if err := json.Unmarshal(message.Data, &cv); err != nil {
			return err
		}
		return cvService.CreateCV(&cv)

	case "cv.update":
		var updateData struct {
			ID string    `json:"id"`
			CV models.CV `json:"cv"`
		}
		if err := json.Unmarshal(message.Data, &updateData); err != nil {
			return err
		}
		return cvService.UpdateCV(updateData.ID, &updateData.CV)

	case "cv.get":
		var getData struct {
			ID string `json:"id"`
		}
		if err := json.Unmarshal(message.Data, &getData); err != nil {
			return err
		}
		_, err := cvService.GetCV(getData.ID)
		return err

	case "cv.export.pdf":
		var exportData struct {
			ID string `json:"id"`
		}
		if err := json.Unmarshal(message.Data, &exportData); err != nil {
			return err
		}
		_, err := cvService.ExportToPDF(exportData.ID)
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
