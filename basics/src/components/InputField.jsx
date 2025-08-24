import React, { useState } from 'react'

const InputField = () => {
    const [display, setDisplay] = useState("");
  return (
    <div>
        <h1>Get Input Field Value</h1>
        <input type="text" value={display} placeholder='Enter username...' onChange={(e) => setDisplay(e.target.value)} />
        <p>{display}</p>
        <button onClick={() => setDisplay("")}>clear</button>
    </div>
  )
}

export default InputField