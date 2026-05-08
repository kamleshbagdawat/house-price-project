import React, { useState } from "react";
import axios from "axios";

export default function App() {
  const [form, setForm] = useState({
    area: "",
    bedrooms: "",
    bathrooms: "",
    garage: "",
  });

  const [price, setPrice] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const predictPrice = async () => {
    setLoading(true);
    try {
      const res = await axios.post("http://127.0.0.1:8000/predict", {
        area: Number(form.area),
        bedrooms: Number(form.bedrooms),
        bathrooms: Number(form.bathrooms),
        garage: Number(form.garage),
      });

      setPrice(res.data.price);
    } catch (error) {
      alert("Backend not running!");
    }
    setLoading(false);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>🏠 House Price Predictor</h1>
        <p style={styles.subtitle}>
          Enter property details to estimate house price
        </p>

        <input
          type="number"
          name="area"
          placeholder="Area (sq ft)"
          onChange={handleChange}
          style={styles.input}
        />

        <input
          type="number"
          name="bedrooms"
          placeholder="Bedrooms"
          onChange={handleChange}
          style={styles.input}
        />

        <input
          type="number"
          name="bathrooms"
          placeholder="Bathrooms"
          onChange={handleChange}
          style={styles.input}
        />

        <input
          type="number"
          name="garage"
          placeholder="Garage"
          onChange={handleChange}
          style={styles.input}
        />

        <button onClick={predictPrice} style={styles.button}>
          {loading ? "Predicting..." : "Predict Price"}
        </button>

        {price && (
          <div style={styles.result}>
            💰 Estimated Price: ₹ {price.toLocaleString()}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    background:
      "linear-gradient(135deg, rgb(30,60,114), rgb(42,82,152), rgb(90,120,255))",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Arial",
  },

  card: {
    width: "420px",
    background: "rgba(255,255,255,0.12)",
    backdropFilter: "blur(15px)",
    borderRadius: "20px",
    padding: "35px",
    boxShadow: "0 10px 35px rgba(0,0,0,0.25)",
    color: "white",
    textAlign: "center",
  },

  title: {
    marginBottom: "10px",
    fontSize: "32px",
  },

  subtitle: {
    fontSize: "14px",
    marginBottom: "25px",
    opacity: 0.8,
  },

  input: {
    width: "100%",
    padding: "14px",
    margin: "10px 0",
    borderRadius: "12px",
    border: "none",
    outline: "none",
    fontSize: "16px",
  },

  button: {
    width: "100%",
    padding: "14px",
    marginTop: "15px",
    borderRadius: "12px",
    border: "none",
    background: "#00c853",
    color: "white",
    fontSize: "18px",
    cursor: "pointer",
    fontWeight: "bold",
  },

  result: {
    marginTop: "25px",
    padding: "15px",
    background: "rgba(255,255,255,0.2)",
    borderRadius: "12px",
    fontSize: "22px",
    fontWeight: "bold",
  },
};