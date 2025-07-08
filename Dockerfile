# Frontend build stage
FROM node:18-alpine AS frontend-build
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ ./
RUN npm run build

# Backend stage
FROM python:3.11-slim as builder
WORKDIR /app

# Install Node.js and npm for frontend build
RUN apt-get update && apt-get install -y curl && \
    curl -fsSL https://deb.nodesource.com/setup_20.x | bash - && \
    apt-get install -y nodejs

# Copy the frontend folder and build it
COPY frontend/ /app/frontend/
RUN cd /app/frontend && npm install && npm run build

# Start a new stage for the final image
FROM python:3.11-slim

# Set the working directory in the container
WORKDIR /app

# Copy backend requirements and install them
COPY backend/requirements.txt /app/
RUN pip install --no-cache-dir -r requirements.txt

# Copy the backend code into the container
COPY backend/ /app/

# Copy the built frontend from the builder stage
COPY --from=builder /app/frontend/dist /app/frontend/dist

# Copy assets
COPY backend/assets /app/assets

# Expose the port the app runs on
EXPOSE 8000

# Define the command to run the application
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
