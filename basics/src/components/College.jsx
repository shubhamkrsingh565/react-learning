import React from "react";
import { collegeData } from "../utils";

const College = () => {
  return (
    <div
      style={{
        backgroundColor: "#ccc",
        padding: "20px",
        borderBottom: "5px solid #000",
        margin: "20px",
        borderRadius: "10px",
      }}
    >
      <h1>College Data</h1>
      {collegeData.map((College) => (
        <div key={College.id}>
          <h2>{College.name}</h2>
          <ul>
            <li>City: {College.city}</li>
            <li>Website: {College.website}</li>
            <li>
              Student:
              {College.student.map((item) => (
                <ul
                  key={item.id}
                  style={{
                    backgroundColor: "#777",
                    padding: "20px",
                    borderBottom: "5px solid #000",
                    margin: "10px 0px",
                    width: "200px",
                    borderRadius: "10px",
                  }}
                >
                  <li> <span style={{fontWeight: "bold"}}>Name:</span> {item.name}</li>
                  <li><span style={{fontWeight: "bold"}}>Age:</span> {item.age}</li>
                  <li><span style={{fontWeight: "bold"}}>Course:</span> {item.course}</li>
                </ul>
              ))}
            </li>
          </ul>
        </div>
      ))}
    </div>
  );
};

export default College;
