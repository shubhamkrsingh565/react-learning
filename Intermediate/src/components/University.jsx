import React, { useState } from "react";
import College from "./College";
import { SubjectContext } from "../context/ContextData";

const University = () => {
  const [subject, setSubject] = useState("")
  return (
    <div style={{ backgroundColor: "yellow", padding: 10, borderRadius: 10 }}>
      <SubjectContext.Provider value={subject}>
        <select value={subject} onChange={(e) => setSubject(e.target.value)}>
          <option value="">Select Subject</option>
          <option value="Maths">Maths</option>
          <option value="English">English</option>
          <option value="History">History</option>
        </select>
        <h2>Context API</h2>
        <button onClick={() => setSubject('')}>Clear Subject</button>
        <College />
      </SubjectContext.Provider>
    </div>
  );
};

export default University;
