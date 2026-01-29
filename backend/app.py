from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import pandas as pd

app = Flask(__name__)
CORS(app)

model = joblib.load("sleep_model.pkl")

@app.route("/")
def home():
    return "NightBalance API is running"

@app.route("/predict", methods=["POST"])
def predict():
    data = request.json

    input_data = pd.DataFrame(
        [[
            data["sleep_duration"],
            data["sleep_quality_score"],
            data["screen_time_before_sleep"],
            data["stress_level"]
        ]],
        columns=[
            "sleep_duration",
            "sleep_quality_score",
            "screen_time_before_sleep",
            "stress_level"
        ]
    )

    prediction = model.predict(input_data)

    return jsonify({
        "sleep_condition": prediction[0]
    })

if __name__ == "__main__":
    app.run(debug=True)
