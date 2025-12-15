# Car Showroom Application

A full-stack application for managing car showroom inventory with PDF generation capabilities.

## Tech Stack
- **Backend**: Spring Boot, Spring Data JPA, H2 Database
- **Frontend**: React, Vite
- **Styling**: Custom CSS (Premium Design)

## Prerequisites
- Java 17 or higher
- Node.js and npm

## How to Run

### 1. Start the Backend
Navigate to the `backend` directory and run:
```bash
cd backend
./mvnw spring-boot:run
```
The backend will start on `http://localhost:9090`.

### 2. Start the Frontend
Navigate to the `frontend` directory and run:
```bash
cd frontend
npm install
npm run dev
```
The frontend will start on `http://localhost:5173` (or 5174 if 5173 is busy).

## Features
- **Add Car**: Enter details like Type, Seats, Color, and Mileage.
- **View Inventory**: See all cars in a premium grid/list view.
- **Edit/Delete**: Manage existing records.
- **Download PDF**: Generate and download a PDF report of the inventory.

## API Endpoints
- `GET /api/cars` - List all cars
- `POST /api/cars` - Add/Update a car
- `DELETE /api/cars/{id}` - Delete a car
- `GET /api/cars/pdf` - Download PDF report
