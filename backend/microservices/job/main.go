package main

import (
	"encoding/json"
	"log"
	"net/http"
	"strconv"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"github.com/rabbitmq/amqp091-go"
	"./api/models"
	"./api/services"
)

type JobController struct {
	service *services.JobService
}

func NewJobController(service *services.JobService) *JobController {
	return &JobController{service: service}
}

func (c *JobController) CreateJob(ctx *gin.Context) {
	var job models.Job
	if err := ctx.ShouldBindJSON(&job); err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	createdJob, err := c.service.CreateJob(&job)
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	ctx.JSON(http.StatusCreated, createdJob)
}

func (c *JobController) GetJob(ctx *gin.Context) {
	jobID := ctx.Param("id")
	job, err := c.service.GetJobByID(jobID)
	if err != nil {
		ctx.JSON(http.StatusNotFound, gin.H{"error": err.Error()})
		return
	}

	ctx.JSON(http.StatusOK, job)
}

func (c *JobController) GetJobs(ctx *gin.Context) {
	page, _ := strconv.Atoi(ctx.DefaultQuery("page", "1"))
	limit, _ := strconv.Atoi(ctx.DefaultQuery("limit", "10"))

	jobs, err := c.service.GetAllJobs(page, limit)
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	ctx.JSON(http.StatusOK, gin.H{"jobs": jobs})
}

func (c *JobController) UpdateJob(ctx *gin.Context) {
	jobID := ctx.Param("id")
	var job models.Job
	if err := ctx.ShouldBindJSON(&job); err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	updatedJob, err := c.service.UpdateJob(jobID, &job)
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	ctx.JSON(http.StatusOK, updatedJob)
}

func (c *JobController) DeleteJob(ctx *gin.Context) {
	jobID := ctx.Param("id")
	err := c.service.DeleteJob(jobID)
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	ctx.JSON(http.StatusOK, gin.H{"message": "Job deleted successfully"})
}

func (c *JobController) SearchJobs(ctx *gin.Context) {
	query := ctx.Query("q")
	location := ctx.Query("location")
	page, _ := strconv.Atoi(ctx.DefaultQuery("page", "1"))
	limit, _ := strconv.Atoi(ctx.DefaultQuery("limit", "10"))

	jobs, err := c.service.SearchJobs(query, location, page, limit)
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	ctx.JSON(http.StatusOK, gin.H{"jobs": jobs})
}

func (c *JobController) ApplyToJob(ctx *gin.Context) {
	jobID := ctx.Param("id")
	userID := ctx.GetString("user_id") // From JWT middleware

	err := c.service.ApplyToJob(jobID, userID)
	if err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	ctx.JSON(http.StatusOK, gin.H{"message": "Applied to job successfully"})
}

func setupRoutes(controller *JobController) *gin.Engine {
	r := gin.Default()

	// CORS middleware
	r.Use(cors.New(cors.Config{
		AllowOrigins:     []string{"http://localhost:4200"},
		AllowMethods:     []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowHeaders:     []string{"Origin", "Content-Type", "Accept", "Authorization"},
		ExposeHeaders:    []string{"Content-Length"},
		AllowCredentials: true,
	}))

	// Health check
	r.GET("/health", func(c *gin.Context) {
		c.JSON(http.StatusOK, gin.H{"status": "healthy"})
	})

	// Job routes
	api := r.Group("/api/jobs")
	{
		api.POST("/", controller.CreateJob)
		api.GET("/", controller.GetJobs)
		api.GET("/search", controller.SearchJobs)
		api.GET("/:id", controller.GetJob)
		api.PUT("/:id", controller.UpdateJob)
		api.DELETE("/:id", controller.DeleteJob)
		api.POST("/:id/apply", controller.ApplyToJob)
	}

	return r
}

func setupMessageConsumer(service *services.JobService) {
	// This would be expanded to handle job-related events
	log.Println("Message consumer setup for job service")
}

func main() {
	log.Println("Starting Job Service...")

	// Initialize service
	jobService := services.NewJobService()

	// Initialize controller
	controller := NewJobController(jobService)

	// Setup message consumer
	setupMessageConsumer(jobService)

	// Setup routes
	router := setupRoutes(controller)

	// Start server
	port := ":8083"
	log.Printf("Job Service running on port %s", port)
	log.Fatal(router.Run(port))
}
