import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

const UserEdit = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const { id } = useParams();
  const url = "http://localhost:3000/users/" + id;
  //   console.log(id);

  useEffect(() => {
    getUserData();
  }, []);

  const getUserData = async () => {
    let res = await fetch(url);
    res = await res.json();
    setName(res.name);
    setAge(res.age);
    setEmail(res.email);

    // console.log(url, res);
  };

  const updateUserData = async () => {
    let res = await fetch(url, {
      method: "Put",
      body: JSON.stringify({ name, email, age }),
    });
    res = await res.json();
    console.log(name, age, email, res);

    if (res) {
      alert("User details updated");
      navigate("/api");
    }
  };

  // console.log(data)

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 10,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <h1>Edit User Details</h1>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        type="text"
        placeholder="Enter name..."
      />
      <input
        value={age}
        onChange={(e) => setAge(e.target.value)}
        type="text"
        placeholder="Enter age..."
      />
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        type="text"
        placeholder="Enter email..."
      />

      <button onClick={updateUserData}>Update User</button>
    </div>
  );
};

export default UserEdit;
