import React, { useState } from "react";

const ColorMixture = () => {
  const colors = JSON.parse(localStorage.getItem("color"));
  const [r, setR] = useState(colors && colors.r ? colors.r : 0);
  const [g, setG] = useState(colors && colors.g ? colors.g : 0);
  const [b, setB] = useState(colors && colors.b ? colors.b : 0);

  const saveColor = () => {
    localStorage.setItem("color", JSON.stringify({ r, g, b }));
  };
  return (
    <div style={{ display: "flex"}}>
      <div>
        <h1>Color Mixture</h1>
        <div
          style={{
            backgroundColor: "rgb(" + r + "," + g + "," + b + ")",
            height: 200,
            width: 200,
            borderRadius: "15px",
            margin: "30px 0px",
          }}
        ></div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <label htmlFor="">Red</label>
          <input
            value={r}
            onChange={(e) => setR(e.target.value)}
            type="range"
            min={0}
            max={255}
          />
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <label htmlFor="">Green</label>
          <input
            value={g}
            onChange={(e) => setG(e.target.value)}
            type="range"
            min={0}
            max={255}
          />
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            marginBottom: 20,
          }}
        >
          <label htmlFor="">Blue</label>
          <input
            value={b}
            onChange={(e) => setB(e.target.value)}
            type="range"
            min={0}
            max={255}
          />
        </div>
        <button onClick={saveColor}>Save color combination</button>
      </div>
      </div>

    </div>
  );
};

export default ColorMixture;
