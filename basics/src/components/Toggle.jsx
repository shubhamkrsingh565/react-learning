import React, { useState } from 'react'

const Toggle = () => {
    const [display, setDisplay] = useState(false);
    const [buttons, setButtons] = useState("Show answer");
  return (
    <div>
        <h1>What is JSX stand for?</h1>
        <button onClick={() => (setDisplay(!display), setButtons(!buttons))}>{buttons}</button>
        {
            display ? <p>SX stands for <b>JavaScript XML</b></p>
            : ""
        }
        
    </div>
  )
}

export default Toggle