import pandas as pd

from sklearn.ensemble import RandomForestClassifier

from sklearn.model_selection import train_test_split

from sklearn.metrics import accuracy_score

import joblib


# LOAD DATASET

data = pd.read_csv("healthcare_dataset.csv")


# INPUT FEATURES

X = data[[
    "temperature",
    "humidity",
    "rainfall"
]]


# OUTPUT LABEL

y = data["disease"]


# TRAIN TEST SPLIT

X_train, X_test, y_train, y_test = train_test_split(

    X,
    y,
    test_size=0.2,
    random_state=42

)


# RANDOM FOREST MODEL

model = RandomForestClassifier()


# TRAIN MODEL

model.fit(X_train, y_train)


# PREDICTIONS

predictions = model.predict(X_test)


# ACCURACY

accuracy = accuracy_score(y_test, predictions)

print(f"Model Accuracy: {accuracy * 100:.2f}%")


# SAVE MODEL

joblib.dump(model, "disease_model.pkl")

print("Model saved as disease_model.pkl")