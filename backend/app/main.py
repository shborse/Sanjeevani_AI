from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.responses import FileResponse
from schemas import ConsultationResponse
import os
import json
import logging

from speech import speech_to_text
from translate import translate_text
from parser import parse_medical_text
from database import (
    save_consultation,
    get_all_consultations,
    get_consultation
)
from pdf_generator import generate_pdf

# ----------------------------------------
# Logging
# ----------------------------------------

logging.basicConfig(level=logging.INFO)

# ----------------------------------------
# App
# ----------------------------------------

app = FastAPI(
    title="Sanjeevani AI Backend",
    description="Medical Voice Assistant Backend",
    version="1.0"
)

# ----------------------------------------
# Folders
# ----------------------------------------

BASE_DIR = os.path.dirname(__file__)

AUDIO_FOLDER = os.path.join(BASE_DIR, "..", "audio")
OUTPUT_FOLDER = os.path.join(BASE_DIR, "..", "outputs")

os.makedirs(AUDIO_FOLDER, exist_ok=True)
os.makedirs(OUTPUT_FOLDER, exist_ok=True)

# ----------------------------------------
# Home
# ----------------------------------------

@app.get("/")
def home():
    return {
        "message": "Sanjeevani AI Backend Running"
    }

# ----------------------------------------
# Health Check
# ----------------------------------------

@app.get("/health")
def health():
    return {
        "status": "healthy",
        "service": "Sanjeevani AI Backend"
    }

# ----------------------------------------
# Process Audio
# ----------------------------------------

@app.post(
    "/process-audio",
    response_model=ConsultationResponse
)
async def process_audio(audio: UploadFile = File(...)):

    try:

        # Save uploaded audio
        audio_path = os.path.join(
            AUDIO_FOLDER,
            audio.filename
        )

        with open(audio_path, "wb") as buffer:
            buffer.write(await audio.read())

        # Speech to Text
        hindi = speech_to_text(audio_path)

        # Translation
        english = translate_text(hindi)

        # Medical Parsing
        structured = parse_medical_text(english)

        # Save consultation
        consultation_id = save_consultation(
            audio.filename,
            hindi,
            english
        )

        # Generate PDF
        generate_pdf(structured)

        # API Response
        output = {

            "consultation_id": consultation_id,

            "uploaded_file": audio.filename,

            "transcript": hindi,

            "translation": english,

            "structured_data": structured,

            "pdf_download": "/download-pdf"

        }

        # Save latest JSON
        json_path = os.path.join(
            OUTPUT_FOLDER,
            "latest_consultation.json"
        )

        with open(
            json_path,
            "w",
            encoding="utf-8"
        ) as f:

            json.dump(
                output,
                f,
                indent=4,
                ensure_ascii=False
            )

        logging.info(
            f"Consultation {consultation_id} processed successfully."
        )

        return output

    except Exception as e:

        logging.error(str(e))

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )

# ----------------------------------------
# Get All Consultations
# ----------------------------------------

@app.get("/consultations")
def consultations():

    return get_all_consultations()

# ----------------------------------------
# Get Consultation by ID
# ----------------------------------------

@app.get("/consultation/{consultation_id}")
def consultation(consultation_id: int):

    data = get_consultation(consultation_id)

    if data is None:

        raise HTTPException(
            status_code=404,
            detail="Consultation not found."
        )

    return data

# ----------------------------------------
# Download Latest PDF
# ----------------------------------------

@app.get("/download-pdf")
def download_pdf():

    pdf_path = os.path.join(
        OUTPUT_FOLDER,
        "prescription.pdf"
    )

    if not os.path.exists(pdf_path):

        raise HTTPException(
            status_code=404,
            detail="Prescription PDF not found."
        )

    return FileResponse(
        pdf_path,
        media_type="application/pdf",
        filename="prescription.pdf"
    )