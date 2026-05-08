import pandas as pd
import pickle
from sklearn.linear_model import LinearRegression

# sample training data
data = {
    "area": [1000, 1200, 1500, 1800, 2000],
    "bedrooms": [2, 3, 3, 4, 4],
    "bathrooms": [1, 2, 2, 3, 3],
    "garage": [1, 1, 2, 2, 3],
    "price": [200000, 250000, 320000, 400000, 480000]
}

df = pd.DataFrame(data)

X = df[["area", "bedrooms", "bathrooms", "garage"]]
y = df["price"]

model = LinearRegression()
model.fit(X, y)

with open("model.pkl", "wb") as f:
    pickle.dump(model, f)

print("model.pkl created successfully")