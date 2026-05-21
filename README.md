# Hospital Patient Management System

A full-stack hospital patient management application with a Spring Boot REST backend and Angular 17 frontend.

## Prerequisites
- Java 17+
- Maven 3.9+
- Node.js 18+
- npm 9+

## Run Backend
```bash
cd /home/runner/work/Spring-/Spring-/backend
mvn spring-boot:run
```
Backend runs on `http://localhost:8080`.

## Access H2 Console
`http://localhost:8080/h2-console`

Use JDBC URL: `jdbc:h2:mem:hospitaldb`

## Run Frontend
```bash
cd /home/runner/work/Spring-/Spring-/frontend
npm install
npm run start
```
Frontend runs on `http://localhost:4200`.

## Default Login Credentials
- userId: `admin123`
- password: `Admin@1234`

## API Endpoints
### Auth
- `POST /api/auth/login`

### Patients (requires authentication)
- `GET /api/patients?page=0&size=5`
- `GET /api/patients/{id}`
- `POST /api/patients`
- `PUT /api/patients/{id}`
- `DELETE /api/patients/{id}`
