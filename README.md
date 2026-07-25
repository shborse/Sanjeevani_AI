Sanjeevani AI  An AI-powered medical consultation assistant that converts a doctor's voice consultation into a structured digital medical record and prescription.Problem StatementDoctors in multilingual regions often spend significant time manually documenting patient consultations. Language barriers and paperwork increase consultation time and can lead to incomplete or inconsistent records.Sanjeevani AI aims to simplify this process by automatically processing spoken consultations and generating structured medical information.FeaturesUpload doctor consultation audio  Speech-to-Text (Mock Implementation)  Hindi to English Translation (Mock Implementation)  AI-based Medical Information Extraction (Mock Implementation)  REST API using FastAPI  Interactive API Documentation using Swagger UI  Project ArchitecturePlaintextDoctor Audio
      │
      ▼
Upload Audio
      │
      ▼
Speech-to-Text
      │
      ▼
Translation
      │
      ▼
Medical Information Parser
      │
      ▼
Structured JSON Response
Tech StackBackendPython 3  FastAPI  Uvicorn  FrontendHTML5 (index.html)  CSS3 (css/style.css)  JavaScript (js/app.js)  Planned AI IntegrationsOpenAI Whisper / Bhashini (Speech-to-Text)  Bhashini Translation API  Gemini / OpenAI LLM (Medical Parsing)  Project StructurePlaintextSanjeevani_AI
│
├── index.html
├── css
│   └── style.css
├── js
│   └── app.js
├── backend
│   ├── app
│   │   ├── database.py
│   │   ├── main.py
│   │   ├── parser.py
│   │   ├── pdf_generator.py
│   │   ├── schemas.py
│   │   ├── speech.py
│   │   └── translate.py
│   │
│   └── requirements.txt
│
├── .gitignore
└── README.md
API EndpointProcess AudioMethod: POST  Endpoint: /process-audio  RequestUpload an audio file using multipart/form-data.  Sample ResponseJSON{
  "uploaded_file": "doctor.wav",
  "transcript": "मुझे तीन दिनों से बुखार है और सिर दर्द है।",
  "translation": "I have had fever and headache for three days.",
  "structured_data": {
    "symptoms": [
      "Fever",
      "Headache"
    ],
    "duration": "3 days",
    "suspected_condition": "Viral Fever",
    "prescribed_medication": [
      {
        "name": "Paracetamol",
        "dosage": "650 mg twice daily",
        "confidence": 0.96
      }
    ],
    "patient_history_notes": "No previous medical history",
    "flags": []
  }
}
Installation1. Clone the repositoryBashgit clone https://github.com/shborse/Sanjeevani_AI.git
2. Move into the projectBashcd Sanjeevani_AI
3. Create a virtual environmentBashpython -m venv venv
4. Activate the virtual environment (Windows)Bashvenv\Scripts\activate
5. Install backend dependenciesBashpip install -r backend/requirements.txt
6. Run the backend serverBashcd backend/app
python -m uvicorn main:app --reload
7. Open Swagger DocumentationNavigate to: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)  8. Run the FrontendOpen index.html directly in your browser or serve it using a local development server (like Live Server in VS Code) to interact with the backend.  Current StatusBackend API completed  Audio upload endpoint completed  Mock Speech-to-Text implemented  Mock Translation implemented  Mock Medical Parser implemented[cite: 1]Frontend interface components integrated[cite: 1]Future WorkIntegrate Bhashini Speech-to-Text API[cite: 1]Integrate Bhashini Translation API[cite: 1]Integrate Gemini/OpenAI for medical parsing[cite: 1]Generate PDF prescriptions[cite: 1]Store consultation history in SQLite[cite: 1]Electronic Health Record (EHR) integration[cite: 1]Doctor authentication and dashboard[cite: 1]TeamShreya Borse – AI & Backend[cite: 1]Gayatri – Frontend[cite: 1]Mayuri – Automation & Workflow[cite: 1]LicenseThis project is developed for educational and hackathon purposes.[cite: 1]
