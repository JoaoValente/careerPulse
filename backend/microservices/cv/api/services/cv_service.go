package services

import (
	"bytes"
	"context"
	"fmt"
	"time"

	"backend/shared/clients"
	"backend/microservices/cv/api/models"

	"go.mongodb.org/mongo-driver/bson"
	"go.mongodb.org/mongo-driver/bson/primitive"
	"go.mongodb.org/mongo-driver/mongo"
	"github.com/jung-kurt/gofpdf"
)

type CVService struct {
	collection *mongo.Collection
}

func NewCVService() *CVService {
	mongoClient := clients.GetMongoClient()
	return &CVService{
		collection: mongoClient.GetCollection("cvs"),
	}
}

func (s *CVService) CreateCV(cv *models.CV) error {
	cv.CreatedAt = time.Now()
	cv.UpdatedAt = time.Now()

	result, err := s.collection.InsertOne(context.Background(), cv)
	if err != nil {
		return err
	}

	cv.ID = result.InsertedID.(primitive.ObjectID)
	return nil
}

func (s *CVService) UpdateCV(id string, cv *models.CV) error {
	objectID, err := primitive.ObjectIDFromHex(id)
	if err != nil {
		return err
	}

	cv.UpdatedAt = time.Now()
	
	_, err = s.collection.UpdateOne(
		context.Background(),
		bson.M{"_id": objectID},
		bson.M{"$set": cv},
	)
	return err
}

func (s *CVService) GetCV(id string) (*models.CV, error) {
	objectID, err := primitive.ObjectIDFromHex(id)
	if err != nil {
		return nil, err
	}

	var cv models.CV
	err = s.collection.FindOne(context.Background(), bson.M{"_id": objectID}).Decode(&cv)
	if err != nil {
		return nil, err
	}

	return &cv, nil
}

func (s *CVService) GetCVsByUser(userID string) ([]models.CV, error) {
	objectID, err := primitive.ObjectIDFromHex(userID)
	if err != nil {
		return nil, err
	}

	cursor, err := s.collection.Find(context.Background(), bson.M{"user_id": objectID})
	if err != nil {
		return nil, err
	}
	defer cursor.Close(context.Background())

	var cvs []models.CV
	err = cursor.All(context.Background(), &cvs)
	return cvs, err
}

func (s *CVService) ExportToPDF(id string) ([]byte, error) {
	cv, err := s.GetCV(id)
	if err != nil {
		return nil, err
	}

	return s.generatePDF(cv)
}

func (s *CVService) generatePDF(cv *models.CV) ([]byte, error) {
	pdf := gofpdf.New("P", "mm", "A4", "")
	pdf.AddPage()
	pdf.SetFont("Arial", "B", 16)

	// Header with name
	pdf.Cell(190, 10, cv.PersonalInfo.FullName)
	pdf.Ln(12)

	// Contact information
	pdf.SetFont("Arial", "", 10)
	pdf.Cell(190, 6, fmt.Sprintf("Email: %s | Phone: %s", cv.PersonalInfo.Email, cv.PersonalInfo.Phone))
	pdf.Ln(8)
	if cv.PersonalInfo.Address != "" {
		pdf.Cell(190, 6, fmt.Sprintf("Address: %s", cv.PersonalInfo.Address))
		pdf.Ln(8)
	}
	if cv.PersonalInfo.LinkedIn != "" {
		pdf.Cell(190, 6, fmt.Sprintf("LinkedIn: %s", cv.PersonalInfo.LinkedIn))
		pdf.Ln(8)
	}

	// Summary
	if cv.PersonalInfo.Summary != "" {
		pdf.Ln(5)
		pdf.SetFont("Arial", "B", 12)
		pdf.Cell(190, 8, "Professional Summary")
		pdf.Ln(10)
		pdf.SetFont("Arial", "", 10)
		pdf.MultiCell(190, 6, cv.PersonalInfo.Summary, "", "", false)
		pdf.Ln(5)
	}

	// Experience
	if len(cv.Experience) > 0 {
		pdf.SetFont("Arial", "B", 12)
		pdf.Cell(190, 8, "Professional Experience")
		pdf.Ln(10)
		
		for _, exp := range cv.Experience {
			pdf.SetFont("Arial", "B", 10)
			pdf.Cell(190, 6, fmt.Sprintf("%s - %s", exp.Position, exp.Company))
			pdf.Ln(8)
			
			pdf.SetFont("Arial", "", 10)
			endDate := "Present"
			if exp.EndDate != nil {
				endDate = exp.EndDate.Format("Jan 2006")
			}
			pdf.Cell(190, 6, fmt.Sprintf("%s - %s", exp.StartDate.Format("Jan 2006"), endDate))
			pdf.Ln(8)
			
			if exp.Description != "" {
				pdf.MultiCell(190, 6, exp.Description, "", "", false)
			}
			pdf.Ln(5)
		}
	}

	// Education
	if len(cv.Education) > 0 {
		pdf.SetFont("Arial", "B", 12)
		pdf.Cell(190, 8, "Education")
		pdf.Ln(10)
		
		for _, edu := range cv.Education {
			pdf.SetFont("Arial", "B", 10)
			pdf.Cell(190, 6, fmt.Sprintf("%s in %s", edu.Degree, edu.Field))
			pdf.Ln(8)
			
			pdf.SetFont("Arial", "", 10)
			pdf.Cell(190, 6, edu.Institution)
			pdf.Ln(8)
			
			endDate := "Present"
			if edu.EndDate != nil {
				endDate = edu.EndDate.Format("Jan 2006")
			}
			pdf.Cell(190, 6, fmt.Sprintf("%s - %s", edu.StartDate.Format("Jan 2006"), endDate))
			pdf.Ln(10)
		}
	}

	// Skills
	if len(cv.Skills) > 0 {
		pdf.SetFont("Arial", "B", 12)
		pdf.Cell(190, 8, "Skills")
		pdf.Ln(10)
		
		pdf.SetFont("Arial", "", 10)
		skillsText := ""
		for i, skill := range cv.Skills {
			if i > 0 {
				skillsText += ", "
			}
			skillsText += skill
		}
		pdf.MultiCell(190, 6, skillsText, "", "", false)
		pdf.Ln(5)
	}

	var buf bytes.Buffer
	err := pdf.Output(&buf)
	if err != nil {
		return nil, err
	}

	return buf.Bytes(), nil
}
