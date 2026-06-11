from flask import Flask, request, jsonify
from flask_cors import CORS
import requests

app = Flask(__name__)
CORS(app)

HF_API_TOKEN = "hf_xxxxxxxxxxxxxxxxxxxxxxxxxxxx"

API_URL = "https://api-inference.huggingface.co/models/google/flan-t5-base"

headers = {
    "Authorization": f"Bearer {HF_API_TOKEN}"
}


@app.route("/")
def home():
    return "MediMind AI Backend Running Successfully!"


@app.route("/analyze", methods=["POST"])
def analyze():

    data = request.json

    symptoms = data.get("symptoms", "")

    prompt = f"""
    User symptoms: {symptoms}

    Give:
    1. Possible causes
    2. General wellness suggestions
    3. When to consult a doctor

    Keep response short and easy to understand.
    """

    payload = {
        "inputs": prompt
    }

    try:

        response = requests.post(
        API_URL,
        headers=headers,
        json=payload
        )

        print("=" * 50)
        print("Status Code:", response.status_code)
        print("Response:", response.text)
        print("=" * 50)

        if "error" in result:
           return jsonify({
              "response": result["error"]
            }), 500

        result = response.json()

        if isinstance(result, list):

            ai_response = result[0].get(
                "generated_text",
                "No response generated."
            )

        else:

            ai_response = str(result)

        return jsonify({
            "response": ai_response
        })

    except Exception as e:

        return jsonify({
        "response": str(e)
        })

if __name__ == "__main__":
    app.run(debug=True)