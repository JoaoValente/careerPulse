package models

import (
	"time"
	"go.mongodb.org/mongo-driver/bson/primitive"
)

type JobPosting struct {
	ID           primitive.ObjectID `bson:"_id,omitempty" json:"id"`
	Title        string             `bson:"title" json:"title"`
	Company      string             `bson:"company" json:"company"`
	Location     string             `bson:"location" json:"location"`
	Description  string             `bson:"description" json:"description"`
	Requirements []string           `bson:"requirements" json:"requirements"`
	Skills       []string           `bson:"skills" json:"skills"`
	Salary       SalaryRange        `bson:"salary" json:"salary"`
	Type         string             `bson:"type" json:"type"` // full-time, part-time, contract
	Remote       bool               `bson:"remote" json:"remote"`
	PostedBy     primitive.ObjectID `bson:"posted_by" json:"posted_by"`
	PostedAt     time.Time          `bson:"posted_at" json:"posted_at"`
	ExpiresAt    time.Time          `bson:"expires_at" json:"expires_at"`
	Active       bool               `bson:"active" json:"active"`
}

type SalaryRange struct {
	Min      int    `bson:"min" json:"min"`
	Max      int    `bson:"max" json:"max"`
	Currency string `bson:"currency" json:"currency"`
}

type Application struct {
	ID          primitive.ObjectID `bson:"_id,omitempty" json:"id"`
	JobID       primitive.ObjectID `bson:"job_id" json:"job_id"`
	UserID      primitive.ObjectID `bson:"user_id" json:"user_id"`
	CVID        primitive.ObjectID `bson:"cv_id" json:"cv_id"`
	CoverLetter string             `bson:"cover_letter" json:"cover_letter"`
	Status      string             `bson:"status" json:"status"` // pending, reviewed, accepted, rejected
	AppliedAt   time.Time          `bson:"applied_at" json:"applied_at"`
	UpdatedAt   time.Time          `bson:"updated_at" json:"updated_at"`
}
