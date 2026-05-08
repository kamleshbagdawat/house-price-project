from fastapi import FastAPI
from pydantic import BaseModel
import pickle
import pandas as pd
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"]
)


with open("model.pkl", "rb") as f:
    model = pickle.load(f)

class HouseData(BaseModel):
    area: int
    bedrooms: int
    bathrooms: int
    garage: int

@app.get("/")
def home():
    return {"message": "House Prediction API Running"}

@app.post("/predict")
def predict(data: HouseData):
    df = pd.DataFrame([[
        data.area,
        data.bedrooms,
        data.bathrooms,
        data.garage
    ]], columns=["area", "bedrooms", "bathrooms", "garage"])

    prediction = model.predict(df)[0]

    return {"price": round(float(prediction), 2)}