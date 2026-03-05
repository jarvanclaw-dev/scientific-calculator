# FastAPI Backend

REST API for scientific calculator operations.

## Features
- Core mathematical operations
- History tracking
- Input validation
- Error handling & logging

## Endpoints
- POST /api/calculate - Perform calculations
- GET /api/history - Retrieve calculation history
- POST /api/clear-history - Clear history

## Dependencies
- FastAPI
- uvicorn
- pydantic
- numpy (for advanced math)