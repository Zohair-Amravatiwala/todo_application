# TODO App

A simple TODO application with:
- Node.js Express API (`api`)
- React frontend (`ui`)
- PostgreSQL database

## Project Structure
```
ToDo_App/
  api/    # Node.js Express backend
  ui/     # React frontend
  docker-compose.yml
```

## Running with Docker Compose
1. Build and start all services:
   ```powershell
   docker-compose up --build
   ```
2. Access the UI at [http://localhost:3000](http://localhost:3000)
3. API runs at [http://localhost:4000](http://localhost:4000)
4. PostgreSQL runs at port 5432

## Environment Variables
- API: `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_HOST`
- UI: `REACT_APP_API_URL`

## Features
- Attractive Material UI frontend
- CRUD operations for TODOs
- Each service runs independently in its own container
