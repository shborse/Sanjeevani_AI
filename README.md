# Sanjeevani AI

## AI-Powered Medical Voice Consultation Assistant

Sanjeevani AI is an AI-powered healthcare assistant that converts doctor-patient voice consultations into structured digital medical records.

The system processes consultation audio, converts speech into text, translates multilingual conversations, extracts important medical information, and generates structured prescription-ready outputs.

The project aims to reduce manual documentation workload for doctors and improve healthcare accessibility in multilingual regions.


# Problem Statement

Doctors spend significant time manually documenting patient consultations after every visit.

Common challenges:

- Manual documentation increases consultation time
- Language barriers affect communication
- Important patient information can be missed
- Maintaining structured digital medical records is difficult

Sanjeevani AI solves this problem by automatically processing voice consultations and converting them into structured medical information.


# Features

## Audio Processing

- Upload doctor consultation audio
- Record consultation audio through browser microphone
- Process voice input through backend pipeline

## AI Pipeline

- Speech-to-Text conversion
- Hindi to English translation
- Medical information extraction
- Structured JSON generation

## Medical Record Generation

Extracts:

- Symptoms
- Duration of symptoms
- Suspected condition
- Prescribed medicines
- Dosage information
- Medical notes
- Warning flags

## Backend

- FastAPI REST API
- Swagger API documentation
- Audio processing pipeline
- PDF prescription generation

## Frontend

- Interactive medical dashboard
- Audio upload interface
- Voice recording support
- Processing status display
- Structured prescription display


# System Architecture

```
Doctor Consultation Audio

          |
          v

     Audio Upload

          |
          v

    FastAPI Backend

          |
          v

   Speech-to-Text

          |
          v

    Translation

          |
          v

 Medical Information Parser

          |
          v

 Structured Medical JSON

          |
          v

 Prescription Generation
```

# Tech Stack

## Backend

- Python 3.x
- FastAPI
- Uvicorn
- Pydantic
- SQLite
- REST APIs

## Frontend

- HTML5
- CSS3
- JavaScript
- MediaRecorder API
- Fetch API

## AI Components

Current implementation:

- Mock Speech-to-Text module
- Mock Translation module
- Mock Medical Parser

Planned integrations:

- OpenAI Whisper / Bhashini Speech API
- Bhashini Translation API
- Gemini / OpenAI LLM for medical information extraction


# Project Structure

```
Sanjeevani_AI
│
├── frontend
│   │
│   ├── index.html
│   │
│   ├── css
│   │   └── style.css
│   │
│   └── js
│       └── app.js
│
├── backend
│   │
│   ├── requirements.txt
│   │
│   └── app
│       │
│       ├── main.py
│       ├── database.py
│       ├── schemas.py
│       ├── speech.py
│       ├── translate.py
│       ├── parser.py
│       └── pdf_generator.py
│
├── audio
│
├── outputs
│
├── .gitignore
│
└── README.md
```


# API Documentation

## Health Check

### Endpoint

```
GET /health
```

### Response

```json
{
    "status": "healthy",
    "service": "Sanjeevani AI Backend"
}
```

---

# Process Consultation Audio

## Endpoint

```
POST /process-audio
```

## Request Type

```
multipart/form-data
```

Parameter:

```
audio : audio file
```

Example:

```
doctor_consultation.wav
```


## Sample Response

```json
{
  "consultation_id": 1,
  "uploaded_file": "doctor.wav",

  "transcript":
  "मुझे तीन दिनों से बुखार है और सिर दर्द है।",

  "translation":
  "I have had fever and headache for three days.",

  "structured_data":
  {
    "symptoms":
    [
      "Fever",
      "Headache"
    ],

    "duration":
    "3 days",

    "suspected_condition":
    "Viral Fever",

    "prescribed_medication":
    [
      {
        "name":
        "Paracetamol",

        "dosage":
        "650 mg twice daily"
      }
    ]
  }
}
```


# Local Setup Instructions

## Prerequisites

Install:

- Python 3.10+
- Git
- Browser (Chrome/Edge recommended)
- 

# Step 1: Clone Repository

```bash
git clone https://github.com/shborse/Sanjeevani_AI.git
```

Move into project:

```bash
cd Sanjeevani_AI
```


# Step 2: Backend Setup

Navigate to backend:

```bash
cd backend
```


## Create Virtual Environment

Windows:

```bash
python -m venv venv
```

Activate:

```bash
venv\Scripts\activate
```

Linux/Mac:

```bash
source venv/bin/activate
```


## Install Dependencies

```bash
pip install -r requirements.txt
```

# Step 3: Run Backend Server

Navigate:

```bash
cd app
```

Start FastAPI:

```bash
uvicorn main:app --reload
```

Successful startup:

```
Uvicorn running on http://127.0.0.1:8000
```


# Step 4: Verify Backend

Open:

```
http://127.0.0.1:8000/health
```

Expected response:

```json
{
 "status":"healthy",
 "service":"Sanjeevani AI Backend"
}
```

# Step 5: Open Swagger Documentation

FastAPI automatically provides API documentation.

Open:

```
http://127.0.0.1:8000/docs
```

Swagger UI allows testing API endpoints directly.


# Step 6: Run Frontend

The frontend is a static HTML/CSS/JavaScript application.

No Node.js installation is required.


## Option 1: VS Code Live Server

1. Open project in VS Code
2. Install Live Server extension
3. Open:

```
frontend/index.html
```

4. Click:

```
Go Live
```


## Option 2: Python Static Server

Navigate:

```bash
cd frontend
```

Run:

```bash
python -m http.server 8080
```

Open:

```
http://localhost:8080
```

# Running Complete Application

The application requires two running terminals.


## Terminal 1: Backend

```bash
cd Sanjeevani_AI/backend

venv\Scripts\activate

cd app

uvicorn main:app --reload
```

Backend runs at:

```
http://127.0.0.1:8000
```


## Terminal 2: Frontend

```bash
cd Sanjeevani_AI/frontend

python -m http.server 8080
```

Frontend runs at:

```
http://localhost:8080
```

# Application Workflow

1. Doctor uploads consultation audio
2. Frontend sends audio to FastAPI backend
3. Backend stores audio file
4. Speech module converts audio into text
5. Translation module converts language
6. Medical parser extracts information
7. Structured medical JSON is returned
8. Prescription PDF is generated


# Current Implementation Status

Completed:

- FastAPI backend
- REST API development
- Audio upload endpoint
- Speech-to-text module
- Translation module
- Medical parser module
- Database integration
- PDF generation
- Frontend dashboard
- Frontend-backend integration


# Future Enhancements

## AI Improvements

- Integrate OpenAI Whisper / Bhashini
- Real-time speech recognition
- Medical LLM integration
- Better multilingual support

## Healthcare Features

- Patient authentication
- Doctor dashboard
- Electronic Health Record integration
- Appointment management
- Cloud deployment
- Secure medical data storage


# Team

| Member | Responsibility |
|--------|----------------|
| Shreya Borse | AI & Backend Development |
| Gayatri | Frontend Development |
| Mayuri | Automation & Workflow |


# License

This project is developed for educational and hackathon purposes.
