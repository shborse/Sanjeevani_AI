# Sanjeevani AI

An AI-powered medical consultation assistant that converts a doctor's voice consultation into a structured digital medical record and prescription.

## Problem Statement

Doctors in multilingual regions often spend significant time manually documenting patient consultations. Language barriers and paperwork increase consultation time and can lead to incomplete or inconsistent records.

Sanjeevani AI aims to simplify this process by automatically processing spoken consultations and generating structured medical information.

---

## Features

- Upload doctor consultation audio
- Speech-to-Text (Mock Implementation)
- Hindi to English Translation (Mock Implementation)
- AI-based Medical Information Extraction (Mock Implementation)
- REST API using FastAPI
- Interactive API Documentation using Swagger UI

---

## Project Architecture

```
Doctor Audio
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
```

---

## Tech Stack

### Backend

- Python 3
- FastAPI
- Uvicorn

### Planned AI Integrations

- OpenAI Whisper / Bhashini (Speech-to-Text)
- Bhashini Translation API
- Gemini / OpenAI LLM (Medical Parsing)

---

## Project Structure

```
Sanjeevani_AI
│
├── backend
│   ├── app
│   │   ├── main.py
│   │   ├── speech.py
│   │   ├── translate.py
│   │   ├── parser.py
│   │   └── schemas.py
│   │
│   └── requirements.txt
│
├── .gitignore
└── README.md
```

---

## API Endpoint

### Process Audio

**POST**

```
/process-audio
```

### Request

Upload an audio file using multipart/form-data.

### Sample Response

```json
{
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
```

---

## Installation

Clone the repository

```bash
git clone https://github.com/shborse/Sanjeevani_AI.git
```

Move into the project

```bash
cd Sanjeevani_AI
```

Create a virtual environment

```bash
python -m venv venv
```

Activate the virtual environment

### Windows

```bash
venv\Scripts\activate
```

Install dependencies

```bash
pip install -r backend/requirements.txt
```

Run the backend server

```bash
cd backend/app
python -m uvicorn main:app --reload
```

Open Swagger Documentation

```
http://127.0.0.1:8000/docs
```

---

## Current Status

- Backend API completed
- Audio upload endpoint completed
- Mock Speech-to-Text implemented
- Mock Translation implemented
- Mock Medical Parser implemented

---

## Future Work

- Integrate Bhashini Speech-to-Text API
- Integrate Bhashini Translation API
- Integrate Gemini/OpenAI for medical parsing
- Generate PDF prescriptions
- Store consultation history in SQLite
- Electronic Health Record (EHR) integration
- Doctor authentication and dashboard

---

## Team

- **Shreya Borse** – AI & Backend
- **Gayatri** – Frontend
- **Mayuri** – Automation & Workflow

---

## License

This project is developed for educational and hackathon purposes.
