# Mini Film Auth

A secure REST API built with Express and Mongoose, featuring JWT authentication and full Docker containerisation support.

## About This Project

This project started as Lab 4 coursework where I built a REST API with user authentication. In Lab 5, I containerised the entire application using Docker, making it portable and easy to deploy anywhere.

## What This App Does

A production ready REST API that includes:

- Express server connected to MongoDB
- Film CRUD operations
- User registration with hashed passwords
- JWT token based authentication
- Protected routes requiring valid tokens
- Full Docker containerisation
- Published Docker image on Docker Hub

## Why I Built This

To properly understand backend and DevOps fundamentals:

- How authentication flows work
- Why we hash passwords and how JWT protects routes
- How Express and Mongoose fit together
- How to containerise applications with Docker
- How to deploy containers to cloud platforms
- How to publish and distribute Docker images

## Application Architecture

### Authentication Flow

**Registration:**

- Validates user input with Joi
- Checks if user already exists
- Hashes password with bcrypt
- Saves user to database

```javascript
const salt = await bcrypt.genSalt(5)
const hashedPassword = await bcrypt.hash(req.body.password, salt)
```

**Login:**

- Verifies email exists
- Compares password hash
- Generates JWT token

```javascript
const token = jwt.sign({_id:user._id}, process.env.TOKEN_SECRET)
```

**Protected Routes:**

- Validates JWT token in auth-token header
- Grants access to film endpoints

### Database Connection

The server only starts after successful MongoDB connection:

```javascript
await mongoose.connect(process.env.DB_CONNECTOR)
```

If the connection fails, the server exits safely instead of running incorrectly.

## Project Structure

```
mini-film-auth/
├── app.js
├── models/
├── routes/
├── validations/
├── middleware/
├── Dockerfile
├── .env
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm installed
- MongoDB Atlas account or local MongoDB
- Docker installed (for containerised deployment)

### Local Development Setup

1. Clone the repository:

```bash
git clone https://github.com/Burcucglyn/CC-week4-Mini-Film-Auth.git
cd CC-week4-Mini-Film-Auth
```

2. Create a `.env` file:

```
DB_CONNECTOR=your_mongodb_connection_string
TOKEN_SECRET=your_secret_key_here
PORT=3000
```

3. Install dependencies:

```bash
npm install
```

4. Run the application:

```bash
npx nodemon app.js
```

The server will start on `http://localhost:3000`

## Docker Deployment

### Building the Docker Image

1. Ensure you have a Dockerfile in the project root:

```dockerfile
FROM alpine
RUN apk add --update nodejs npm
COPY . /src
WORKDIR /src
RUN npm install
EXPOSE 3000
ENTRYPOINT ["node", "./app.js"]
```

2. Build the image:

```bash
docker image build -t mini-film-auth:1 .
```

### Running the Container

Run the containerised application:

```bash
docker container run -d --name mini-film-auth --publish 80:3000 mini-film-auth:1
```

The application will be accessible on port 80.

### Stopping and Managing Containers

Stop the container:

```bash
docker stop mini-film-auth
```

Remove the container:

```bash
docker rm mini-film-auth
```

View container logs:

```bash
docker logs mini-film-auth
```

### Using the Published Docker Image

Pull and run the pre-built image from Docker Hub:

```bash
docker pull burcucglyn/mini-film-auth:1
docker run -d --name my-film-app --publish 8080:3000 burcucglyn/mini-film-auth:1
```

## API Endpoints

### Authentication Endpoints

**Register a new user:**

```
POST /api/user/register

Headers:
  Content-Type: application/json

Body:
{
  "username": "your_username",
  "email": "your_email@example.com",
  "password": "your_password"
}
```

**Login:**

```
POST /api/user/login

Headers:
  Content-Type: application/json

Body:
{
  "email": "your_email@example.com",
  "password": "your_password"
}

Response:
{
  "auth-token": "your_jwt_token_here"
}
```

### Film Endpoints (Protected)

All film endpoints require authentication. Include the token in the request header:

```
auth-token: your_jwt_token_here
```

**Get all films:**

```
GET /api/film

Headers:
  auth-token: your_jwt_token_here
```

**Create a new film:**

```
POST /api/film

Headers:
  Content-Type: application/json
  auth-token: your_jwt_token_here

Body:
{
  "title": "Film Title",
  "year": "2024",
  "genre": "Action",
  "director": "Director Name",
  "rating": 8.5
}
```

## Testing with Postman

1. Register a user at `POST http://your_host/api/user/register`
2. Login at `POST http://your_host/api/user/login`
3. Copy the auth-token from the response
4. Add auth-token header to film requests
5. Access film endpoints at `GET http://your_host/api/film`

## Input Validation

The application validates all user input using Joi schemas:

```javascript
username: joi.string().min(3).max(256).required()
email: joi.string().min(6).max(256).required().email()
password: joi.string().min(6).max(1024).required()
```

Invalid input is rejected before reaching the database.

## Security Features

- Passwords hashed with bcrypt
- JWT token based authentication
- Environment variables for sensitive data
- Input validation on all endpoints
- Protected routes requiring valid tokens

## What I Learned

### Backend Development

- How to structure a REST API properly
- Differences between validation, authentication, and authorisation
- How JWT authentication works end to end
- Why password hashing is essential
- MongoDB Atlas integration with Mongoose

### Docker and DevOps

- How to create effective Dockerfiles
- Container lifecycle management
- Port mapping and networking
- Publishing images to Docker Hub
- Deploying containers on cloud platforms
- Troubleshooting containerised applications

### Problem Solving

- Debugging port conflicts
- Resolving dependency installation issues
- Managing environment configurations
- Custom authentication header implementations
- Git authentication methods

## Deployment Notes

### Environment Variables

The application requires the following environment variables:

- `DB_CONNECTOR`: MongoDB connection string
- `TOKEN_SECRET`: Secret key for JWT signing
- `PORT`: Application port (default 3000)

These should be configured in the `.env` file for local development or passed to the container at runtime for production deployments.

### Database Configuration

The application connects to MongoDB using the connection string in `DB_CONNECTOR`. Ensure your MongoDB instance:

- Is accessible from your deployment environment
- Has the correct network access rules configured
- Contains the `DBFilms` database
- Has the `ColFilms` collection created

### Port Configuration

- Application runs on port 3000 inside the container
- Map to any available host port using `--publish HOST_PORT:3000`
- Default mapping in examples uses port 80 for HTTP access

## Troubleshooting

### Container fails to start

Check the logs:

```bash
docker logs mini-film-auth
```

Common issues:

- Missing `.env` file
- Invalid MongoDB connection string
- Port already in use

### Authentication not working

Ensure you are:

- Using `auth-token` header (not Authorization)
- Including the complete token from login response
- Not including "Bearer" prefix in the token value

### Cannot access from external host

Verify:

- Container is running: `docker ps`
- Port mapping is correct
- Firewall rules allow traffic on the mapped port

## Docker Hub

The image is publicly available at:

```
https://hub.docker.com/r/burcucglyn/mini-film-auth
```

## Technologies Used

- Node.js
- Express.js
- MongoDB with Mongoose
- bcrypt for password hashing
- jsonwebtoken for JWT
- Joi for validation
- Docker for containerisation
- Alpine Linux as base image
