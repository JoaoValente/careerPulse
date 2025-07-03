# CVMatcher - Professional CV Builder & Job Portal

A comprehensive platform for creating professional CVs and finding job opportunities, built with Angular frontend and Go microservices backend.

## 🚀 Features

### CV Management
- **Professional CV Builder**: Create and edit CVs through intuitive forms
- **PDF Export**: Convert CVs to high-quality PDF format using LaTeX
- **Multiple CV Support**: Create and manage multiple CV versions
- **Real-time Preview**: View your CV as you build it

### Job Portal
- **Job Listings**: Browse and search through job opportunities
- **Job Applications**: Apply to jobs with your CV
- **Application Tracking**: Monitor your application status
- **Job Matching**: Get recommendations based on your CV

### User Features
- **User Authentication**: Secure login and registration
- **Profile Management**: Manage your personal information
- **Responsive Design**: Works perfectly on all devices
- **Modern UI**: Built with Bootstrap and Tailwind CSS

## 🏗️ Architecture

### Microservices Backend (Go)
- **Gateway Service**: API gateway and routing
- **Auth Service**: User authentication and authorization
- **CV Service**: CV management and PDF generation
- **Job Service**: Job listings and applications
- **Application Service**: Job application management

### Frontend (Angular 19)
- **Modern Angular**: Latest Angular with standalone components
- **Responsive UI**: Bootstrap 5 + Tailwind CSS
- **Type Safety**: Full TypeScript implementation
- **Lazy Loading**: Optimized performance with route-based code splitting

### Infrastructure
- **MongoDB**: Document database for data storage
- **RabbitMQ**: Message broker for microservice communication
- **Docker**: Containerized deployment
- **Nginx**: Reverse proxy and static file serving

## 📁 Project Structure

```
CVMatcher/
├── backend/
│   ├── shared/
│   │   └── clients/          # MongoDB & RabbitMQ clients
│   ├── microservices/
│   │   ├── gateway/          # API Gateway
│   │   │   ├── api/
│   │   │   │   ├── controllers/
│   │   │   │   ├── models/
│   │   │   │   └── routes/
│   │   │   ├── docker/
│   │   │   └── main.go
│   │   ├── auth/             # Authentication Service
│   │   │   ├── api/
│   │   │   │   ├── controllers/
│   │   │   │   ├── models/
│   │   │   │   └── services/
│   │   │   ├── docker/
│   │   │   └── main.go
│   │   ├── cv/               # CV Management Service
│   │   │   ├── api/
│   │   │   │   ├── controllers/
│   │   │   │   ├── models/
│   │   │   │   └── services/
│   │   │   ├── docker/
│   │   │   └── main.go
│   │   └── job/              # Job Management Service
│   │       ├── api/
│   │       │   ├── controllers/
│   │       │   ├── models/
│   │       │   └── services/
│   │       ├── docker/
│   │       └── main.go
│   ├── go.mod
│   └── go.sum
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/    # Angular components
│   │   │   ├── services/      # API services
│   │   │   ├── models/        # TypeScript interfaces
│   │   │   └── guards/        # Route guards
│   │   └── styles.css
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
├── docker-compose.yml
├── .env
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Docker & Docker Compose
- Node.js 18+ (for local development)
- Go 1.23+ (for local development)

### Using Docker (Recommended)

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd CVMatcher
   ```

2. **Start the services**
   ```bash
   docker-compose up -d
   ```

3. **Access the application**
   - Frontend: http://localhost:4200
   - Backend API: http://localhost:8080
   - RabbitMQ Management: http://localhost:15672 (guest/guest)

### Local Development

#### Backend Setup
```bash
cd backend
go mod download
go run microservices/gateway/main.go    # Terminal 1
go run microservices/auth/main.go       # Terminal 2
go run microservices/cv/main.go         # Terminal 3
go run microservices/job/main.go        # Terminal 4
```

#### Frontend Setup
```bash
cd frontend
npm install
npm start
```

#### Infrastructure (Local)
```bash
# MongoDB
docker run -d -p 27017:27017 --name mongo mongo:7.0

# RabbitMQ
docker run -d -p 5672:5672 -p 15672:15672 --name rabbitmq rabbitmq:3.12-management
```

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:

```env
# Database
MONGO_URI=mongodb://mongo:27017
DB_NAME=cvmatcher

# Message Queue
RABBITMQ_URI=amqp://guest:guest@rabbitmq:5672/

# Authentication
JWT_SECRET=your-super-secret-jwt-key

# Services
PORT=8080
```

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/v1/auth/register` - User registration
- `POST /api/v1/auth/login` - User login

### CV Endpoints
- `POST /api/v1/cv` - Create CV
- `GET /api/v1/cv/:id` - Get CV
- `PUT /api/v1/cv/:id` - Update CV
- `GET /api/v1/cv/:id/export/pdf` - Export CV to PDF

### Job Endpoints
- `GET /api/v1/jobs` - List jobs
- `POST /api/v1/jobs` - Create job posting
- `POST /api/v1/jobs/apply` - Apply to job

## 🛠️ Technology Stack

### Backend
- **Go 1.23**: High-performance backend services
- **Gin**: Web framework for APIs
- **MongoDB**: NoSQL database
- **RabbitMQ**: Message broker
- **JWT**: Authentication tokens
- **gofpdf**: PDF generation

### Frontend
- **Angular 19**: Modern web framework
- **TypeScript**: Type-safe development
- **Bootstrap 5**: UI components
- **Tailwind CSS**: Utility-first CSS
- **RxJS**: Reactive programming

### DevOps
- **Docker**: Containerization
- **Docker Compose**: Multi-container orchestration
- **Nginx**: Reverse proxy and web server

## 🎨 UI Features

- **Responsive Design**: Works on all screen sizes
- **Modern Interface**: Clean and professional design
- **Interactive Forms**: Intuitive CV builder
- **Real-time Validation**: Instant feedback
- **Loading States**: Smooth user experience
- **Animations**: Subtle transitions and effects

## 🔒 Security

- **JWT Authentication**: Secure token-based auth
- **Password Hashing**: bcrypt encryption
- **CORS Protection**: Cross-origin request security
- **Input Validation**: Server and client-side validation
- **Security Headers**: Nginx security configurations

## 🚀 Deployment

### Production Deployment
1. Set production environment variables
2. Build and deploy with Docker Compose
3. Configure reverse proxy (Nginx)
4. Set up SSL certificates
5. Configure monitoring and logging

### Scaling
- Horizontal scaling of microservices
- Load balancing with Nginx
- Database replication
- Message queue clustering

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙋‍♂️ Support

For support and questions:
- Create an issue on GitHub
- Contact the development team

---

**CVMatcher** - Empowering careers through technology 🚀