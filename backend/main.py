import os
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import List
import uvicorn
from pydantic import BaseModel

from rag import ICDSystem
from agent import AgentVerifier

app = FastAPI(title="Medico API", version="2.0")

# Allow CORS for Frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize RAG System
icd_system = ICDSystem()
agent = AgentVerifier()

class ICDPrediction(BaseModel):
    diagnosis: str
    icd_code: str
    description: str
    reasoning: str = None
    verification: dict = None

@app.get("/health")
def health_check():
    return {"status": "ok", "message": "Medico API is running"}

@app.post("/predict", response_model=List[ICDPrediction])
async def predict_icd(file: UploadFile = File(...)):
    if not file.filename.endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are supported")
    
    # Save temp file
    temp_filename = f"temp_{file.filename}"
    with open(temp_filename, "wb") as buffer:
        buffer.write(await file.read())
    
    try:
        # Run RAG Pipeline
        results = icd_system.process_pdf(temp_filename)
        
        # Run Agent Verification
        for res in results:
            res['verification'] = agent.verify_prediction(res['diagnosis'], res['icd_code'])
            
        return results
    except Exception as e:
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        if os.path.exists(temp_filename):
            os.remove(temp_filename)

@app.get("/charts")
def get_charts():
    """Mock API to simulate fetching charts from UAT"""
    return [
        {"id": "101", "patient": "John Doe", "date": "2023-10-27", "status": "Pending"},
        {"id": "102", "patient": "Jane Smith", "date": "2023-10-28", "status": "Completed"},
    ]

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
