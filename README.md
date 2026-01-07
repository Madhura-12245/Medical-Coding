# Medico AI - ICD Code Prediction System

## Quick Start

### Option 1: Using Batch Scripts (Easiest)
1. Double-click `start_backend.bat` to start the backend server
2. Double-click `start_frontend.bat` to start the frontend UI
3. Open your browser to the URL shown by the frontend (usually http://localhost:5173)

### Option 2: Manual Commands

**Terminal 1 - Backend:**
```bash
cd backend
pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm install
npm run dev
```

## Usage
1. Navigate to the frontend URL (http://localhost:5173)
2. Click "Analyze New Report" tab
3. Upload a medical PDF report
4. Click "Analyze Report"
5. View the predicted ICD codes with reasoning and agent verification

## API Endpoints
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs
- Health Check: http://localhost:8000/health

## Project Structure
```
medical coding/
├── backend/
│   ├── main.py          # FastAPI server
│   ├── rag.py           # RAG pipeline (Pinecone + Gemini)
│   ├── agent.py         # Agent verification
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── components/
│   │   │   ├── UploadReport.jsx
│   │   │   └── Dashboard.jsx
│   │   └── index.css
│   └── package.json
└── medico.py           # Original Phase 1 notebook
```
