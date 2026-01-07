import os
import google.generativeai as genai
from pinecone import Pinecone
from sentence_transformers import SentenceTransformer
from pypdf import PdfReader

# Configuration (Ideally move to .env)
PINECONE_API_KEY = "pcsk_3esFyT_vh8f3DJTHdS284XTNRrTZYBQ4GCu4Jm7zLK7KjMDrUt4yFSpvNbX8A7uCU7H5S"
GEMINI_API_KEY = "AIzaSyBrlJ-WuJpVYEsDPy0SV-gIwmt2cy3nOLs"
INDEX_NAME = "icd-index"

class ICDSystem:
    def __init__(self):
        print("Initializing ICD System...")
        # 1. Initialize Pinecone
        self.pc = Pinecone(api_key=PINECONE_API_KEY)
        self.index = self.pc.Index(INDEX_NAME)
        
        # 2. Initialize Embeddings
        self.embedding_model = SentenceTransformer("all-MiniLM-L6-v2")
        
        # 3. Initialize Gemini
        genai.configure(api_key=GEMINI_API_KEY)
        self.llm = genai.GenerativeModel("gemini-2.5-flash") # Or "gemini-pro" if 2.5 not available

    def extract_text_from_pdf(self, pdf_path: str) -> str:
        reader = PdfReader(pdf_path)
        text = ""
        for page in reader.pages:
            text += page.extract_text()
        return text

    def extract_diagnoses(self, report_text: str) -> list[str]:
        """
        Uses LLM to extract a list of diagnoses from the report.
        """
        prompt = f"""
        You are a medical coding expert.
        From the following medical report, extract all distinct diagnoses suitable for ICD coding.
        Return ONLY a list of diagnoses, one per line. Do not add numbering or bullets.
        
        Report:
        {report_text}
        """
        try:
            response = self.llm.generate_content(prompt)
            # Clean up response
            lines = response.text.strip().split('\n')
            diagnoses = [line.strip().lstrip('- ').strip() for line in lines if line.strip()]
            return diagnoses
        except Exception as e:
            print(f"Error extracting diagnoses: {e}")
            return []

    def retrieve_icd(self, diagnosis: str, top_k=3):
        """
        Vector search in Pinecone.
        """
        query_embedding = self.embedding_model.encode(diagnosis).tolist()
        results = self.index.query(
            vector=query_embedding,
            top_k=top_k,
            include_metadata=True
        )
        return results["matches"]

    def generate_reasoning(self, diagnosis: str, icd_match: dict) -> str:
        """
        Uses LLM to explain why this ICD code matches the diagnosis.
        """
        code = icd_match['metadata']['icd_code']
        desc = icd_match['metadata']['description']
        
        prompt = f"""
        Explain directly why the ICD code '{code}' ({desc}) is appropriate for the diagnosis '{diagnosis}'.
        Be concise (1 sentence).
        """
        try:
            response = self.llm.generate_content(prompt)
            return response.text.strip()
        except:
            return "Match based on semantic similarity."

    def process_pdf(self, pdf_path: str):
        # 1. Text Extraction
        text = self.extract_text_from_pdf(pdf_path)
        if not text:
            return []

        # 2. Extract Diagnoses
        diagnoses = self.extract_diagnoses(text)
        
        results = []
        for diagnosis in diagnoses:
            # 3. Retrieve ICD
            matches = self.retrieve_icd(diagnosis, top_k=1)
            if not matches:
                continue
            
            best_match = matches[0]
            
            # 4. Generate Reasoning
            reasoning = self.generate_reasoning(diagnosis, best_match)
            
            results.append({
                "diagnosis": diagnosis,
                "icd_code": best_match['metadata']['icd_code'],
                "description": best_match['metadata']['description'],
                "reasoning": reasoning
            })
            
        return results
