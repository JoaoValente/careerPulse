package controllers

import (
	"net/http"
	"backend/shared/clients"
	"backend/microservices/gateway/api/models"

	"github.com/gin-gonic/gin"
)

type GatewayController struct {
	rabbitClient *clients.RabbitMQClient
}

func NewGatewayController() *GatewayController {
	return &GatewayController{
		rabbitClient: clients.GetRabbitMQClient(),
	}
}

// Auth routes
func (gc *GatewayController) Register(c *gin.Context) {
	var user models.User
	if err := c.ShouldBindJSON(&user); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// Publish to auth service
	err := gc.rabbitClient.PublishMessage("auth_exchange", "user.register", user)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to process registration"})
		return
	}

	c.JSON(http.StatusAccepted, gin.H{"message": "Registration request submitted"})
}

func (gc *GatewayController) Login(c *gin.Context) {
	var credentials struct {
		Email    string `json:"email"`
		Password string `json:"password"`
	}

	if err := c.ShouldBindJSON(&credentials); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// Publish to auth service
	err := gc.rabbitClient.PublishMessage("auth_exchange", "user.login", credentials)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to process login"})
		return
	}

	c.JSON(http.StatusAccepted, gin.H{"message": "Login request submitted"})
}

// CV routes
func (gc *GatewayController) CreateCV(c *gin.Context) {
	var cv models.CV
	if err := c.ShouldBindJSON(&cv); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// Publish to CV service
	err := gc.rabbitClient.PublishMessage("cv_exchange", "cv.create", cv)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create CV"})
		return
	}

	c.JSON(http.StatusAccepted, gin.H{"message": "CV creation request submitted"})
}

func (gc *GatewayController) UpdateCV(c *gin.Context) {
	cvID := c.Param("id")
	var cv models.CV
	if err := c.ShouldBindJSON(&cv); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	updateData := struct {
		ID string      `json:"id"`
		CV models.CV   `json:"cv"`
	}{
		ID: cvID,
		CV: cv,
	}

	// Publish to CV service
	err := gc.rabbitClient.PublishMessage("cv_exchange", "cv.update", updateData)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update CV"})
		return
	}

	c.JSON(http.StatusAccepted, gin.H{"message": "CV update request submitted"})
}

func (gc *GatewayController) GetCV(c *gin.Context) {
	cvID := c.Param("id")
	
	// Publish to CV service
	err := gc.rabbitClient.PublishMessage("cv_exchange", "cv.get", map[string]string{"id": cvID})
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to get CV"})
		return
	}

	c.JSON(http.StatusAccepted, gin.H{"message": "CV retrieval request submitted"})
}

func (gc *GatewayController) ExportCVToPDF(c *gin.Context) {
	cvID := c.Param("id")
	
	// Publish to CV service
	err := gc.rabbitClient.PublishMessage("cv_exchange", "cv.export.pdf", map[string]string{"id": cvID})
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to export CV"})
		return
	}

	c.JSON(http.StatusAccepted, gin.H{"message": "CV export request submitted"})
}

// Job posting routes
func (gc *GatewayController) CreateJobPosting(c *gin.Context) {
	var job models.JobPosting
	if err := c.ShouldBindJSON(&job); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// Publish to job service
	err := gc.rabbitClient.PublishMessage("job_exchange", "job.create", job)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create job posting"})
		return
	}

	c.JSON(http.StatusAccepted, gin.H{"message": "Job posting creation request submitted"})
}

func (gc *GatewayController) GetJobPostings(c *gin.Context) {
	// Publish to job service
	err := gc.rabbitClient.PublishMessage("job_exchange", "job.list", map[string]string{})
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to get job postings"})
		return
	}

	c.JSON(http.StatusAccepted, gin.H{"message": "Job listings request submitted"})
}

func (gc *GatewayController) ApplyToJob(c *gin.Context) {
	var application models.Application
	if err := c.ShouldBindJSON(&application); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// Publish to application service
	err := gc.rabbitClient.PublishMessage("application_exchange", "application.create", application)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to submit application"})
		return
	}

	c.JSON(http.StatusAccepted, gin.H{"message": "Application submitted successfully"})
}
