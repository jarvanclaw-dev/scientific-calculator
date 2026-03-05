from fastapi import FastAPI, HTTPException from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, validator
import math
from datetime import datetime
import json
from typing import Optional, List

app = FastAPI(
    title="Scientific Calculator API",
    description="REST API for scientific calculator operations",
    version="1.0.0",
    openapi_url="/api/openapi.json",
    docs_url="/docs",
    redoc_url="/redoc"
)

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# History storage
calculation_history: List[dict] = []

class CalculationRequest(BaseModel):
    expression: str

    @validator('expression')
    def validate_expression(cls, v):
        if not v or not v.strip():
            raise ValueError('Expression cannot be empty')
        return v.strip()

class CalculationResponse(BaseModel):
    success: bool
    result: Optional[float] = None
    expression: Optional[str] = None
    error: Optional[str] = None

def evaluate_expression(expr: str) -> float:
    """Evaluate mathematical expression safely using Python's eval."""
    safe_dict = {
        **math.__dict__,
        'pi': math.pi,
        'e': math.e,
    }

    try:
        # Replace common math functions with their math module equivalents
        expr = expr.lower()
        for func in ['sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'sqrt', 'log', 'ln']:
            expr = expr.replace(f'{func}(', f'math.{func}(')

        result = eval(expr, {"__builtins__": None}, safe_dict)

        if not isinstance(result, (int, float)):
            raise ValueError('Result must be a number')

        return float(result)

    except Exception as e:
        raise ValueError(f'Invalid expression: {str(e)}')

@app.get("/")
async def root():
    return {"message": "Scientific Calculator API", "version": "1.0.0"}

@app.post("/api/calculate", response_model=CalculationResponse)
async def calculate(request: CalculationRequest):
    """Perform a calculation."""
    try:
        result = evaluate_expression(request.expression)

        # Add to history
        history_entry = {
            "expression": request.expression,
            "result": result,
            "timestamp": datetime.now().isoformat()
        }
        calculation_history.insert(0, history_entry)

        # Keep history limited to 100 entries
        if len(calculation_history) > 100:
            calculation_history = calculation_history[:100]

        return CalculationResponse(
            success=True,
            result=result,
            expression=request.expression
        )

    except ValueError as e:
        return CalculationResponse(
            success=False,
            error=str(e)
        )
    except Exception as e:
        return CalculationResponse(
            success=False,
            error=f'Internal server error: {str(e)}'
        )

@app.get("/api/history", response_model=dict)
async def get_history():
    """Get calculation history."""
    return {"history": calculation_history}

@app.post("/api/clear-history")
async def clear_history():
    """Clear calculation history."""
    global calculation_history
    calculation_history = []
    return {"success": True, "message": "History cleared"}