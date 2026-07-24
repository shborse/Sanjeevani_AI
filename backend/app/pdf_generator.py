import os

from reportlab.platypus import SimpleDocTemplate

from reportlab.platypus import Paragraph

from reportlab.lib.styles import getSampleStyleSheet

styles=getSampleStyleSheet()

OUTPUT=os.path.join(

    os.path.dirname(__file__),

    "..",

    "outputs"

)

os.makedirs(OUTPUT,exist_ok=True)

def generate_pdf(data):

    pdf_path=os.path.join(

        OUTPUT,

        "prescription.pdf"

    )

    doc=SimpleDocTemplate(pdf_path)

    story=[]

    story.append(

        Paragraph(

            "<b>Sanjeevani AI Prescription</b>",

            styles["Title"]

        )

    )

    story.append(

        Paragraph(

            f"Symptoms : {', '.join(data['symptoms'])}",

            styles["BodyText"]

        )

    )

    story.append(

        Paragraph(

            f"Duration : {data['duration']}",

            styles["BodyText"]

        )

    )

    if data["prescribed_medication"]:

        med=data["prescribed_medication"][0]

        story.append(

            Paragraph(

                f"Medicine : {med['name']}",

                styles["BodyText"]

            )

        )

        story.append(

            Paragraph(

                f"Dosage : {med['dosage']}",

                styles["BodyText"]

            )

        )

    doc.build(story)

    return pdf_path