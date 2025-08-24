import React, { useRef, useState } from 'react'

const RefComponent = () => {
    const inputRef = useRef(null);
    const inputHandler = () => {
        console.log(inputRef.current.value)
        inputRef.current.focus();
        inputRef.current.style.color="red";
        // inputRef.current.placeholder="enter password";
        inputRef.current.value="123";

    }
  return (
    <div>
      <h3>useRef</h3>
        <input ref={inputRef}  type="text" placeholder='Enter user name' />
        <button onClick={inputHandler}>Focus on Input field</button>
    </div>
  )
}

export default RefComponent