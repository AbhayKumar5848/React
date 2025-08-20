import React from "react";
import ReactDOM from "react-dom/client";

function Card(props) {
  return (
    <div style={{ border: "2px solid black", padding: "10px", borderRadius: "8px", width: "220px" }}>
      <img
        src="https://www.bonkerscorner.com/cdn/shop/files/Bonkerscorner_Black-nirvana_oversized-tshirt6_960x_crop_center.jpg?v=1730111290"
        height="200px"
        width="200px"
        alt={props.cloth}
      />
      <div style={{ textAlign: "center" }}>
        <h2>{props.cloth}</h2>
        <h1>{props.offer}</h1>
        <h2>Shop Now</h2>
      </div>
    </div>
  );
}

const arr = [
  { cloth: "T-shirt", offer: "40-80% off" },
  { cloth: "Jeans", offer: "30-50% off" },
  { cloth: "Kurta", offer: "25-60% off" },
  { cloth: "Pyjama", offer: "10-30% off" },
  { cloth: "Lungi", offer: "50-70% off" }
];

function App() {
  return (
    <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
      {arr.map((value, index) => (
        <Card key={index} cloth={value.cloth} offer={value.offer} />
      ))}
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
