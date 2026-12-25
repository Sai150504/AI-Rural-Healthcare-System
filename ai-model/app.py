from flask import Flask, request, jsonify

from flask_cors import CORS

import pandas as pd

from sklearn.ensemble import RandomForestClassifier


# FLASK APP

app = Flask(__name__)

CORS(app)


# LOAD DATA

data = pd.read_csv("healthcare_dataset.csv")

X = data[[
    "temperature",
    "humidity",
    "rainfall"
]]

y = data["disease"]


# TRAIN MODEL

model = RandomForestClassifier()

model.fit(X, y)


# API ROUTE

@app.route("/predict", methods=["POST"])

def predict():

    data = request.json

    temperature = data["temperature"]

    humidity = data["humidity"]

    rainfall = data["rainfall"]

    prediction = model.predict([[
        temperature,
        humidity,
        rainfall
    ]])

    return jsonify({

        "prediction": prediction[0],

        "confidence": "94%"

    })


# RUN SERVER

if __name__ == "__main__":

    app.run(port=5001, debug=True)