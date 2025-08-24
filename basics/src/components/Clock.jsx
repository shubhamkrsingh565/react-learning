import React, { useEffect, useState } from "react";

const Clock = () => {
  const [time, setTime] = useState(0);
  const [color, setColor] = useState("red");

  useEffect(() => {
    setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
  }, []);

  return (
    <div>
      <h1>Digital Clock in React js</h1>
      <select onChange={(event) => setColor(event.target.value)}>
        <option value="red">Red</option>
        <option value="green">Green</option>
        <option value="yellow">Yellow</option>
        <option value="orange">Orange</option>
      </select>
      <p
        style={{
          color: color,
          background: "black",
          width: "120px",
          padding: "5px",
          borderRadius: "5px",
          textAlign: "center",
          fontSize: "20px",
          fontWeight: "bold",
        }}
      >
        {time}
      </p>
    </div>
  );
};

export default Clock;
