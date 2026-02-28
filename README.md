# ♾️ Infinite Fibonacci Generator

A beautiful, high-performance web application designed to compute and display the infinite Fibonacci sequence. It combines a sleek glassmorphism UI built with vanilla HTML/CSS/JS alongside a powerful backend server using Python and FastAPI.

## ✨ Features

- **Infinite Generation via Generator Logic**: The sequence calculations use native Python generator functions (`function*`) allowing the math to be evaluated infinitely on demand without blowing up your memory.
- **Two Generation Modes**: 
  - **Count-based**: Generate exact quantities of the sequence (e.g., specific numbers like 10, 50, 500 digits).
  - **Value-based (`Generate Upto`)**: Cap the calculation based on a maximum numerical value (e.g., generate all Fibonacci numbers up to 10,000 without going over limit).
- **FastAPI Python Backend**: Performs heavy math processing on a decoupled backend server. 
- **Graceful Rendering**: Employs rapid document fragment rendering to prevent the DOM browser threads from blocking while generating thousands of numbers, plus a smooth staggered animation load.
- **Modern Glassmorphism UI**: High-end translucent interface with deep color palettes and fluid UI feedback.

---

## 🚀 How to Run Locally

You only need Python installed on your computer to run the project.

### 1. Install Requirements
Ensure you have `fastapi` and `uvicorn` (the web server) installed to host the API and project files locally.

```bash
pip install fastapi uvicorn
```

### 2. Start the Server
Navigate to the project directory in your terminal and run the local server script:

```bash
python main.py
```

### 3. Open the App in Your Browser
The FastAPI server is pre-configured to automatically host your frontend UI files alongside the API endpoints!

Once the server is running, simply open your favorite web browser and go to:
-->  **http://127.0.0.1:8000**

---

## 🛠️ Project Structure

- **`main.py`**: The server backend. Hosts the Python Fibonacci generator logic inside FastAPI routes (`/api/fibonacci` & `/api/fibonacci/upto`) and serves the static frontend HTML.
- **`index.html`**: The structure and layout for the graphical interface and inputs.
- **`style.css`**: All layout styling, flex boxes, glowing aesthetics, gradient backgrounds, and animations.
- **`script.js`**: Frontend logic. Intercepts your input requests, pings the FastAPI backend, retrieves the massive arrays, and iteratively inserts them beautifully into the user DOM interface safely independent of state clashing. 

## ⚖️ Built For Scale
Standard native `number` objects inside typical JavaScript loops begin losing significant precision around the 1,477th digit in mathematical progression sequences like Fibonacci. By delegating generation to Python through a decoupled REST API, standard type sizes are safely bypassed.
