# Scientific Calculator App

A full-stack scientific calculator with Next.js frontend and FastAPI backend, designed for extensibility and ready for local deployment.

## Features

- ✓ **Scientific Operations**: trigonometric, logarithmic, and advanced functions
- ✓ **History Tracking**: persist calculation history with timestamps
- ✓ **REST API**: clean, reusable API design with Swagger documentation
- ✓ **Modern UI**: responsive calculator interface
- ✓ **Easy Deployment**: Docker and local setup options
- ✓ **Extensible Architecture**: designed for future enhancements

## Tech Stack

**Frontend:**
- Next.js 13.5
- React 18
- Tailwind CSS

**Backend:**
- FastAPI
- Python 3.11
- Pydantic
- NumPy

## Quick Start

### Docker (Recommended)

```bash
# Build and start all services
docker-compose up --build

# Access the app
# Calculator: http://localhost:3000
# API Docs: http://localhost:8000/docs
```

### Local Setup

**Backend:**
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

## API Documentation

Complete API documentation available at: http://localhost:8000/docs

### Key Endpoints

- `POST /api/calculate` - Perform calculations
- `GET /api/history` - Retrieve history
- `POST /api/clear-history` - Clear history

See [docs/API.md](docs/API.md) for detailed API reference.

## Project Structure

```
scientific-calculator/
├── backend/
│   ├── main.py          # FastAPI application
│   ├── requirements.txt # Python dependencies
│   └── README.md
├── frontend/
│   ├── pages/
│   ├── components/
│   ├── package.json
│   └── README.md
├── docs/
│   ├── API.md           # API documentation
│   └── SETUP.md         # Setup guide
├── Dockerfile           # Multi-stage Docker config
├── docker-compose.yml   # Container orchestration
├── .dockerignore
└── README.md
```

## Supported Operations

### Basic
- Arithmetic: `+`, `-`, `*`, `/`, `^`, `%`
- Functions: `sqrt`, `cbrt`
- Constants: `pi`, `e`

### Scientific
- Trigonometric: `sin`, `cos`, `tan`, `asin`, `acos`, `atan`
- Hyperbolic: `sinh`, `cosh`, `tanh`
- Logarithmic: `log`, `ln`
- Absolute: `abs`
- Rounding: `round`, `floor`, `ceil`

## Extensibility

This architecture is designed for easy extension:
- Add new operations: extend `evaluate_expression()` in `backend/main.py`
- Custom UI themes: modify Tailwind classes in `frontend/components/Calculator.tsx`
- Additional backends: add more endpoints to FastAPI
- Different calculators: create new calculator components in `frontend/components/`

## Future Enhancements

- User accounts and saved calculations
- Unit conversions
- Graphing visualizations
- Custom functions
- Export results to CSV/PDF
- Dark mode enhancement