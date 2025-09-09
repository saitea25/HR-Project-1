# Candidate Management System - Project 1

A complete candidate management system built with React and FastAPI.

## Technology Stack

- **Frontend**: React 19
- **Backend**: Python FastAPI
- **Database**: MySQL
- **API Documentation**: Swagger/OpenAPI

## Features

- Add new candidates
- View all candidates in a table
- Edit existing candidates
- Delete candidates
- Form validation
- Responsive design

## Setup Instructions

### Backend Setup
1. Navigate to backend folder: `cd backend`
2. Create virtual environment: `python -m venv venv`
3. Activate virtual environment: `venv\Scripts\activate`
4. Install dependencies: `pip install -r requirements.txt`
5. Start server: `python main.py`
6. Backend runs on: `http://localhost:8000`

### Frontend Setup
1. Navigate to frontend folder: `cd frontend`
2. Install dependencies: `npm install`
3. Start development server: `npm start`
4. Frontend runs on: `http://localhost:3000`

### Database Setup
1. Create MySQL database: `CREATE DATABASE hr_system;`
2. Tables are created automatically by SQLAlchemy

## API Endpoints

- `GET /api/candidates` - Get all candidates
- `POST /api/candidates` - Create new candidate
- `PUT /api/candidates/{id}` - Update candidate
- `DELETE /api/candidates/{id}` - Delete candidate
- `GET /docs` - API documentation

## Demo Features

- Complete CRUD operations
- Real-time form validation
- Responsive table design
- Error handling
- Loading states