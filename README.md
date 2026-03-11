# Hospital Management System - Backend API

A comprehensive Node.js backend API for hospital patient management system built with Express.js and MongoDB.

## Features

- Patient registration and management
- Search patients by name or disease
- RESTful API endpoints
- MongoDB database integration
- Input validation and error handling
- Pagination support

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone <your-github-repo-url>
cd hospital_management
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```env
MONGODB_URI=mongodb://localhost:27017/hospital_management
PORT=3000
```

4. Start MongoDB service (if running locally)

## Running the Application

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on `http://localhost:3000`

## API Endpoints

### Patient Management

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/patients` | Register a new patient |
| GET | `/patients` | Get all patients (paginated) |
| GET | `/patients/:id` | Get patient by ID |
| PUT | `/patients/:id` | Update patient details |
| DELETE | `/patients/:id` | Delete patient record |
| GET | `/patients/search?name=xyz&disease=abc` | Search patients by name or disease |

### Sample API Requests

#### Register a Patient (POST /patients)
```json
{
  "fullName": "John Doe",
  "email": "john.doe@example.com",
  "phoneNumber": "+1234567890",
  "age": 30,
  "gender": "Male",
  "disease": "Hypertension",
  "doctorAssigned": "Dr. Smith",
  "roomNumber": "101",
  "patientType": "Inpatient",
  "status": "Admitted"
}
```

#### Get All Patients (GET /patients)
```bash
curl http://localhost:3000/patients
```

#### Search Patients (GET /patients/search)
```bash
curl "http://localhost:3000/patients/search?name=john"
curl "http://localhost:3000/patients/search?disease=hypertension"
```

## Project Structure

```
hospital_management/
├── models/
│   └── Patient.js          # Patient MongoDB schema
├── routes/
│   └── patientRoutes.js    # Patient API routes
├── server.js               # Main server file
├── package.json            # Dependencies and scripts
├── .env                    # Environment variables
└── README.md              # This file
```

## Technologies Used

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **dotenv** - Environment variable management

## Deployment

### GitHub
1. Create a new repository on GitHub
2. Push this code to your repository

### Render
1. Connect your GitHub repository to Render
2. Set environment variables in Render dashboard
3. Deploy the application

## Testing

Use Postman or any API testing tool to test the endpoints. Import the provided Postman collection for easy testing.

## License

ISC