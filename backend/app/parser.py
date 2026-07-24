import re

def parse_medical_text(text):

    text = text.lower()

    # -------------------------
    # Symptoms
    # -------------------------
    symptoms = []

    symptom_keywords = {
        "fever": "Fever",
        "headache": "Headache",
        "cough": "Cough",
        "cold": "Cold",
        "vomiting": "Vomiting",
        "nausea": "Nausea",
        "diarrhea": "Diarrhea",
        "stomach pain": "Stomach Pain",
        "chest pain": "Chest Pain",
        "body pain": "Body Pain",
        "fatigue": "Fatigue",
        "weakness": "Weakness",
        "sore throat": "Sore Throat",
        "breathlessness": "Breathlessness",
        "dizziness": "Dizziness"
    }

    for keyword, symptom in symptom_keywords.items():
        if keyword in text:
            symptoms.append(symptom)

    # -------------------------
    # Duration
    # -------------------------
    duration = "Unknown"

    number_pattern = r"\d+\s+(day|days|week|weeks|month|months)"

    match = re.search(number_pattern, text)

    if match:
        duration = match.group()

    else:

        words = [
            "one",
            "two",
            "three",
            "four",
            "five",
            "six",
            "seven",
            "eight",
            "nine",
            "ten"
        ]

        for word in words:

            if f"{word} day" in text or f"{word} days" in text:
                duration = f"{word} days"
                break

            if f"{word} week" in text or f"{word} weeks" in text:
                duration = f"{word} weeks"
                break

            if f"{word} month" in text or f"{word} months" in text:
                duration = f"{word} months"
                break

    # -------------------------
    # Medicines
    # -------------------------
    medicines = []

    medicine_database = {

        "paracetamol": "650 mg twice daily",

        "crocin": "500 mg twice daily",

        "azithromycin": "500 mg once daily",

        "dolo": "650 mg twice daily",

        "ibuprofen": "400 mg after meals",

        "cetirizine": "10 mg at night"

    }

    for medicine, dosage in medicine_database.items():

        if medicine in text:

            medicines.append({

                "name": medicine.title(),

                "dosage": dosage,

                "confidence": 0.95

            })

    # -------------------------
    # Suspected Condition
    # -------------------------

    suspected_condition = "General Consultation"

    if "fever" in text and "cough" in text:

        suspected_condition = "Viral Infection"

    elif "fever" in text:

        suspected_condition = "Viral Fever"

    elif "headache" in text:

        suspected_condition = "Migraine / Headache"

    elif "stomach pain" in text:

        suspected_condition = "Gastric Issue"

    elif "cold" in text:

        suspected_condition = "Common Cold"

    # -------------------------
    # Patient History
    # -------------------------

    history = "None"

    if "diabetes" in text:

        history = "Patient has Diabetes"

    elif "hypertension" in text:

        history = "Patient has Hypertension"

    elif "asthma" in text:

        history = "Patient has Asthma"

    # -------------------------
    # Flags
    # -------------------------

    flags = []

    if len(symptoms) == 0:

        flags.append("No symptoms identified.")

    if duration == "Unknown":

        flags.append("Duration could not be identified.")

    if len(medicines) == 0:

        flags.append("No medication identified.")

    # -------------------------
    # Final JSON
    # -------------------------

    return {

        "symptoms": symptoms,

        "duration": duration,

        "suspected_condition": suspected_condition,

        "prescribed_medication": medicines,

        "patient_history_notes": history,

        "flags": flags

    }