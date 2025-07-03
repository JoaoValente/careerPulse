package services

import (
	"context"
	"encoding/json"
	"fmt"
	"log"
	"time"

	"github.com/rabbitmq/amqp091-go"
	"go.mongodb.org/mongo-driver/bson"
	"go.mongodb.org/mongo-driver/bson/primitive"
	"go.mongodb.org/mongo-driver/mongo"
	"go.mongodb.org/mongo-driver/mongo/options"
	"../models"
	"../../../shared/clients"
)

type JobService struct {
	client     *mongo.Client
	db         *mongo.Database
	collection *mongo.Collection
	amqpCh     *amqp091.Channel
}

func NewJobService() *JobService {
	client := clients.GetMongoClient()
	db := client.Database("cvmatcher")
	collection := db.Collection("jobs")
	amqpCh := clients.GetRabbitMQChannel()

	return &JobService{
		client:     client,
		db:         db,
		collection: collection,
		amqpCh:     amqpCh,
	}
}

func (s *JobService) CreateJob(job *models.Job) (*models.Job, error) {
	job.ID = primitive.NewObjectID()
	job.CreatedAt = time.Now()
	job.UpdatedAt = time.Now()

	_, err := s.collection.InsertOne(context.TODO(), job)
	if err != nil {
		return nil, fmt.Errorf("failed to create job: %w", err)
	}

	// Publish job created event
	s.publishJobEvent("job.created", job)

	return job, nil
}

func (s *JobService) GetJobByID(jobID string) (*models.Job, error) {
	objID, err := primitive.ObjectIDFromHex(jobID)
	if err != nil {
		return nil, fmt.Errorf("invalid job ID: %w", err)
	}

	var job models.Job
	err = s.collection.FindOne(context.TODO(), bson.M{"_id": objID}).Decode(&job)
	if err != nil {
		if err == mongo.ErrNoDocuments {
			return nil, fmt.Errorf("job not found")
		}
		return nil, fmt.Errorf("failed to get job: %w", err)
	}

	return &job, nil
}

func (s *JobService) GetAllJobs(page, limit int) ([]*models.Job, error) {
	skip := (page - 1) * limit
	
	cursor, err := s.collection.Find(context.TODO(), bson.M{}, 
		options.Find().SetSkip(int64(skip)).SetLimit(int64(limit)))
	if err != nil {
		return nil, fmt.Errorf("failed to get jobs: %w", err)
	}
	defer cursor.Close(context.TODO())

	var jobs []*models.Job
	for cursor.Next(context.TODO()) {
		var job models.Job
		if err := cursor.Decode(&job); err != nil {
			log.Printf("Error decoding job: %v", err)
			continue
		}
		jobs = append(jobs, &job)
	}

	return jobs, nil
}

func (s *JobService) UpdateJob(jobID string, job *models.Job) (*models.Job, error) {
	objID, err := primitive.ObjectIDFromHex(jobID)
	if err != nil {
		return nil, fmt.Errorf("invalid job ID: %w", err)
	}

	job.UpdatedAt = time.Now()
	update := bson.M{"$set": job}

	_, err = s.collection.UpdateOne(context.TODO(), bson.M{"_id": objID}, update)
	if err != nil {
		return nil, fmt.Errorf("failed to update job: %w", err)
	}

	// Get updated job
	updatedJob, err := s.GetJobByID(jobID)
	if err != nil {
		return nil, err
	}

	// Publish job updated event
	s.publishJobEvent("job.updated", updatedJob)

	return updatedJob, nil
}

func (s *JobService) DeleteJob(jobID string) error {
	objID, err := primitive.ObjectIDFromHex(jobID)
	if err != nil {
		return fmt.Errorf("invalid job ID: %w", err)
	}

	// Get job before deletion for event
	job, err := s.GetJobByID(jobID)
	if err != nil {
		return err
	}

	_, err = s.collection.DeleteOne(context.TODO(), bson.M{"_id": objID})
	if err != nil {
		return fmt.Errorf("failed to delete job: %w", err)
	}

	// Publish job deleted event
	s.publishJobEvent("job.deleted", job)

	return nil
}

func (s *JobService) SearchJobs(query string, location string, page, limit int) ([]*models.Job, error) {
	filter := bson.M{}

	if query != "" {
		filter["$or"] = []bson.M{
			{"title": bson.M{"$regex": query, "$options": "i"}},
			{"description": bson.M{"$regex": query, "$options": "i"}},
			{"company": bson.M{"$regex": query, "$options": "i"}},
		}
	}

	if location != "" {
		filter["location"] = bson.M{"$regex": location, "$options": "i"}
	}

	skip := (page - 1) * limit
	cursor, err := s.collection.Find(context.TODO(), filter, 
		options.Find().SetSkip(int64(skip)).SetLimit(int64(limit)))
	if err != nil {
		return nil, fmt.Errorf("failed to search jobs: %w", err)
	}
	defer cursor.Close(context.TODO())

	var jobs []*models.Job
	for cursor.Next(context.TODO()) {
		var job models.Job
		if err := cursor.Decode(&job); err != nil {
			log.Printf("Error decoding job: %v", err)
			continue
		}
		jobs = append(jobs, &job)
	}

	return jobs, nil
}

func (s *JobService) ApplyToJob(jobID, userID string) error {
	objID, err := primitive.ObjectIDFromHex(jobID)
	if err != nil {
		return fmt.Errorf("invalid job ID: %w", err)
	}

	userObjID, err := primitive.ObjectIDFromHex(userID)
	if err != nil {
		return fmt.Errorf("invalid user ID: %w", err)
	}

	// Check if job exists
	job, err := s.GetJobByID(jobID)
	if err != nil {
		return err
	}

	// Check if user already applied
	for _, applicantID := range job.Applicants {
		if applicantID == userObjID {
			return fmt.Errorf("user already applied to this job")
		}
	}

	// Add applicant
	update := bson.M{
		"$push": bson.M{"applicants": userObjID},
		"$set":  bson.M{"updated_at": time.Now()},
	}

	_, err = s.collection.UpdateOne(context.TODO(), bson.M{"_id": objID}, update)
	if err != nil {
		return fmt.Errorf("failed to apply to job: %w", err)
	}

	// Publish job application event
	eventData := map[string]interface{}{
		"job_id":  jobID,
		"user_id": userID,
		"applied_at": time.Now(),
	}
	s.publishEvent("job.application.created", eventData)

	return nil
}

func (s *JobService) publishJobEvent(eventType string, job *models.Job) {
	s.publishEvent(eventType, job)
}

func (s *JobService) publishEvent(eventType string, data interface{}) {
	if s.amqpCh == nil {
		log.Printf("RabbitMQ channel not available for event: %s", eventType)
		return
	}

	body, err := json.Marshal(data)
	if err != nil {
		log.Printf("Error marshaling event data: %v", err)
		return
	}

	err = s.amqpCh.Publish(
		"",         // exchange
		eventType,  // routing key
		false,      // mandatory
		false,      // immediate
		amqp091.Publishing{
			ContentType: "application/json",
			Body:        body,
		})

	if err != nil {
		log.Printf("Error publishing event %s: %v", eventType, err)
	} else {
		log.Printf("Published event: %s", eventType)
	}
}
