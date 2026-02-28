from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from typing import List

app = FastAPI(title="Fibonacci Generator API")

# Enable CORS for local development so the frontend can communicate with the backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def fibonacci_generator():
    """Generates an infinite Fibonacci series."""
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b

@app.get("/api/fibonacci")
async def get_fibonacci(count: int = 10):
    """
    Returns a sequence of Fibonacci numbers up to the specified count.
    Uses the Python generator logic to calculate the sequence.
    """
    if count <= 0:
        raise HTTPException(status_code=400, detail="Count must be a positive integer.")
    # Prevent the server from hanging on extremely large requests
    if count > 10000:
        raise HTTPException(status_code=400, detail="Count limit is 10000 to prevent server overload.")
        
    fib_gen = fibonacci_generator()
    
    # We must convert BigInt numbers (if they get too large) to strings before sending in JSON
    # Python handles arbitrarily large integers automatically, but standard JSON or JS might struggle
    result = []
    for _ in range(count):
        result.append(str(next(fib_gen)))
        
    return {"sequence": result}


@app.get("/api/fibonacci/upto")
async def get_fibonacci_upto(max_value: int = 100):
    """
    Returns a sequence of Fibonacci numbers up to, but not exceeding, the specified max_value.
    Uses the Python generator logic to calculate the sequence.
    """
    if max_value < 0:
        raise HTTPException(status_code=400, detail="Max value must be a non-negative integer.")
        
    # Prevent extreme calculations
    if max_value > 10**2000: # 2000 digits limit
        raise HTTPException(status_code=400, detail="Requested max value is too large.")

    fib_gen = fibonacci_generator()
    result = []
    
    while True:
        next_val = next(fib_gen)
        if next_val > max_value:
            break
        result.append(str(next_val))
        
    return {"sequence": result}

# Serve the static files for the frontend
@app.get("/")
async def serve_index():
    return FileResponse("index.html")

@app.get("/{filename}")
async def serve_static(filename: str):
    if filename in ["style.css", "script.js"]:
        return FileResponse(filename)
    raise HTTPException(status_code=404, detail="Not Found")


if __name__ == "__main__":
    import uvicorn
    # Make sure to run the server if this file is executed directly
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
