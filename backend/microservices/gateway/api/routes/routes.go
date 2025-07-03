package routes

import (
	"backend/microservices/gateway/api/controllers"
	"github.com/gin-gonic/gin"
)

func SetupRoutes(router *gin.Engine) {
	controller := controllers.NewGatewayController()

	// API v1 routes
	v1 := router.Group("/api/v1")
	{
		// Auth routes
		auth := v1.Group("/auth")
		{
			auth.POST("/register", controller.Register)
			auth.POST("/login", controller.Login)
		}

		// CV routes
		cv := v1.Group("/cv")
		{
			cv.POST("/", controller.CreateCV)
			cv.PUT("/:id", controller.UpdateCV)
			cv.GET("/:id", controller.GetCV)
			cv.GET("/:id/export/pdf", controller.ExportCVToPDF)
		}

		// Job posting routes
		jobs := v1.Group("/jobs")
		{
			jobs.POST("/", controller.CreateJobPosting)
			jobs.GET("/", controller.GetJobPostings)
			jobs.POST("/apply", controller.ApplyToJob)
		}
	}

	// Health check
	router.GET("/health", func(c *gin.Context) {
		c.JSON(200, gin.H{"status": "ok"})
	})
}
