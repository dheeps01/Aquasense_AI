import os
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

# Configure Gemini
api_key = os.getenv("GEMINI_API_KEY")
if api_key:
    genai.configure(api_key=api_key)

def generate_explanation(ph: float, tds: float, turbidity: float, prediction: str, confidence: float) -> str:
    if not api_key or api_key == "your_api_key_here":
        return "AI explanation is currently unavailable. The classification shown above is based on the trained ML model."
    
    try:
        model = genai.GenerativeModel('gemini-3.5-flash')
        prompt = f"""
        You are an AI assistant in a Smart Water Potability Assessment System.
        A machine learning model has just analyzed a water sample with the following parameters:
        - pH: {ph}
        - TDS (Total Dissolved Solids): {tds} ppm
        - Turbidity: {turbidity} NTU
        
        The ML model predicted that this water is {prediction} with a confidence of {confidence * 100:.1f}%.
        
        Provide a concise (2-3 sentences), easy-to-understand explanation for a non-technical user about why these values might result in this classification.
        Do NOT claim this is a certified laboratory test. Clearly mention that this explanation is based on the provided parameters and the ML prediction.
        """
        
        response = model.generate_content(prompt)
        return response.text.strip()
    except Exception as e:
        print(f"Gemini API Error: {e}")
        return "AI explanation is currently unavailable. The classification shown above is based on the trained ML model."
