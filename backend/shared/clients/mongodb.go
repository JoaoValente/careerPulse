package clients

import (
	"context"
	"fmt"
	"log"
	"time"

	"go.mongodb.org/mongo-driver/mongo"
	"go.mongodb.org/mongo-driver/mongo/options"
)

type MongoClient struct {
	Client   *mongo.Client
	Database *mongo.Database
}

var mongoInstance *MongoClient

func NewMongoClient(uri, dbName string) (*MongoClient, error) {
	if mongoInstance != nil {
		return mongoInstance, nil
	}

	clientOptions := options.Client().ApplyURI(uri)
	
	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()

	client, err := mongo.Connect(ctx, clientOptions)
	if err != nil {
		return nil, fmt.Errorf("failed to connect to MongoDB: %v", err)
	}

	// Test the connection
	err = client.Ping(ctx, nil)
	if err != nil {
		return nil, fmt.Errorf("failed to ping MongoDB: %v", err)
	}

	mongoInstance = &MongoClient{
		Client:   client,
		Database: client.Database(dbName),
	}

	log.Printf("Connected to MongoDB database: %s", dbName)
	return mongoInstance, nil
}

func GetMongoClient() *MongoClient {
	return mongoInstance
}

func (m *MongoClient) GetCollection(name string) *mongo.Collection {
	return m.Database.Collection(name)
}

func (m *MongoClient) Close() error {
	if m.Client != nil {
		ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
		defer cancel()
		return m.Client.Disconnect(ctx)
	}
	return nil
}
