from pydantic import BaseModel
from typing import List


class Medication(BaseModel):
    name: str
    dosage: str
    confidence: float


class MedicalData(BaseModel):

    symptoms: List[str]

    duration: str

    suspected_condition: str

    prescribed_medication: List[Medication]

    patient_history_notes: str

    flags: List[str]


class ConsultationResponse(BaseModel):

    consultation_id: int

    uploaded_file: str

    transcript: str

    translation: str

    structured_data: MedicalData

    pdf_download: str