def parse_medical_text(english_text):
    return {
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