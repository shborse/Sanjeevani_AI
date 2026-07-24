from fastapi import FastAPI, UploadFile, File
import os

from speech import speech_to_text
from translate import translate_text
from parser import parse_medical_text

app = FastAPI()

# Create audio directory if it doesn't exist
os.makedirs("../audio", exist_ok=True)

@app.get("/")
def home():
    return {"message": "Sanjeevani AI Backend Running"}

@app.post("/process-audio")
async def process_audio(audio: UploadFile = File(...)):

    # Save uploaded audio
    file_path = f"../audio/{audio.filename}"

    with open(file_path, "wb") as buffer:
        buffer.write(await audio.read())

    # Mock AI pipeline
    hindi = speech_to_text(file_path)
    english = translate_text(hindi)
    structured = parse_medical_text(english)

    return {
        "uploaded_file": audio.filename,
        "saved_path": file_path,
        "transcript": hindi,
        "translation": english,
        "structured_data": structured
    }