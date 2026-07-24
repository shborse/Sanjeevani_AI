from deep_translator import GoogleTranslator

def translate_text(text):

    try:

        return GoogleTranslator(
            source="hi",
            target="en"
        ).translate(text)

    except:

        return text