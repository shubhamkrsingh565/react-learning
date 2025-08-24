import React, { useState } from 'react'

const ControlledComponent = () => {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  return (
    <>
      <h1>Controlled Component</h1>
      <form action="/form-submitted" method='POST'>
        <input type="text" value={name} placeholder='Enter name...' onChange={(e) => setName(e.target.value)} /> <br /> <br />
        <input type="password" value={password} placeholder='Enter password...' onChange={(e) => setPassword(e.target.value)} /> <br /> <br />
        <input type="text" value={email} placeholder='Enter email...' onChange={(e) => setEmail(e.target.value)} /> <br /> <br />

        <button>Submit</button>
      </form>
      <h2>Your Details...</h2>
      <p>Name: <b>{name}</b> </p>
      <p>Password: <b>{password}</b></p>
      <p>Email: <b>{email}</b></p>
    </>
  )
}

export default ControlledComponent