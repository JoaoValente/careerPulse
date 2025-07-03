package models

import (
	"time"
	"go.mongodb.org/mongo-driver/bson/primitive"
)

type User struct {
	ID       primitive.ObjectID `bson:"_id,omitempty" json:"id"`
	Email    string             `bson:"email" json:"email"`
	Password string             `bson:"password" json:"password,omitempty"`
	Name     string             `bson:"name" json:"name"`
	CreatedAt time.Time         `bson:"created_at" json:"created_at"`
	UpdatedAt time.Time         `bson:"updated_at" json:"updated_at"`
}

type CV struct {
	ID            primitive.ObjectID `bson:"_id,omitempty" json:"id"`
	UserID        primitive.ObjectID `bson:"user_id" json:"user_id"`
	PersonalInfo  PersonalInfo       `bson:"personal_info" json:"personal_info"`
	Experience    []Experience       `bson:"experience" json:"experience"`
	Education     []Education        `bson:"education" json:"education"`
	Skills        []string           `bson:"skills" json:"skills"`
	Languages     []Language         `bson:"languages" json:"languages"`
	Certifications []Certification   `bson:"certifications" json:"certifications"`
	Projects      []Project          `bson:"projects" json:"projects"`
	CreatedAt     time.Time          `bson:"created_at" json:"created_at"`
	UpdatedAt     time.Time          `bson:"updated_at" json:"updated_at"`
}

type PersonalInfo struct {
	FullName    string `bson:"full_name" json:"full_name"`
	Email       string `bson:"email" json:"email"`
	Phone       string `bson:"phone" json:"phone"`
	Address     string `bson:"address" json:"address"`
	LinkedIn    string `bson:"linkedin" json:"linkedin"`
	GitHub      string `bson:"github" json:"github"`
	Website     string `bson:"website" json:"website"`
	Summary     string `bson:"summary" json:"summary"`
}

type Experience struct {
	Company     string    `bson:"company" json:"company"`
	Position    string    `bson:"position" json:"position"`
	StartDate   time.Time `bson:"start_date" json:"start_date"`
	EndDate     *time.Time `bson:"end_date,omitempty" json:"end_date,omitempty"`
	Description string    `bson:"description" json:"description"`
	Current     bool      `bson:"current" json:"current"`
}

type Education struct {
	Institution string    `bson:"institution" json:"institution"`
	Degree      string    `bson:"degree" json:"degree"`
	Field       string    `bson:"field" json:"field"`
	StartDate   time.Time `bson:"start_date" json:"start_date"`
	EndDate     *time.Time `bson:"end_date,omitempty" json:"end_date,omitempty"`
	GPA         string    `bson:"gpa,omitempty" json:"gpa,omitempty"`
}

type Language struct {
	Name  string `bson:"name" json:"name"`
	Level string `bson:"level" json:"level"`
}

type Certification struct {
	Name         string    `bson:"name" json:"name"`
	Issuer       string    `bson:"issuer" json:"issuer"`
	IssueDate    time.Time `bson:"issue_date" json:"issue_date"`
	ExpiryDate   *time.Time `bson:"expiry_date,omitempty" json:"expiry_date,omitempty"`
	CredentialID string    `bson:"credential_id,omitempty" json:"credential_id,omitempty"`
}

type Project struct {
	Name        string   `bson:"name" json:"name"`
	Description string   `bson:"description" json:"description"`
	Technologies []string `bson:"technologies" json:"technologies"`
	URL         string   `bson:"url,omitempty" json:"url,omitempty"`
	StartDate   time.Time `bson:"start_date" json:"start_date"`
	EndDate     *time.Time `bson:"end_date,omitempty" json:"end_date,omitempty"`
}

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
