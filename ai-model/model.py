import pandas as pd

from sklearn.ensemble import RandomForestClassifier

# LOAD DATASET

data = pd.read_csv("healthcare_dataset.csv")

# INPUTS

X = data[[
    "temperature",
    "humidity",
    "rainfall"
]]

# OUTPUT

y = data["disease"]

# TRAIN MODEL

model = RandomForestClassifier()

model.fit(X, y)

print("AI Model Trained Successfully")