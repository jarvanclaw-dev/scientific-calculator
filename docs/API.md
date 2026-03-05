# Scientific Calculator API

## Base URL
http://localhost:8000/api

## Endpoints

### Calculate
Performs mathematical operations.

```http
POST /calculate
Content-Type: application/json

{
  "expression": "sin(45) + sqrt(16) * 2"
}
```

**Response:**
```json
{
  "success": true,
  "result": "7.41421356237",
  "expression": "sin(45) + sqrt(16) * 2"
}
```

**Error Response:**
```json
{
  "success": false,
  "error": "Invalid expression syntax"
}
```

### History
Retrieves calculation history.

```http
GET /history
```

**Response:**
```json
{
  "history": [
    {
      "expression": "sin(45) + sqrt(16) * 2",
      "result": "7.41421356237",
      "timestamp": "2026-03-05T16:17:00Z"
    }
  ]
}
```

### Clear History
Clears calculation history.

```http
POST /clear-history
```

**Response:**
```json
{
  "success": true,
  "message": "History cleared"
}
```

## Supported Operations

Basic:
- +, -, *, /, ^
- Modulo (%)
- Factorial (!)

Trigonometric:
- sin (degrees), cos, tan
- asin, acos, atan
- sinh, cosh, tanh

Logarithmic:
- log, ln
- log10, log2

Advanced:
- sqrt, cbrt
- abs, round, floor, ceil
- pi, e constants