/* eslint-disable no-unused-vars */
import React, { useState } from 'react'

const FormValidation = () => {
  const [name, setName] = useState('');
  const [nameError, setNameError] = useState();
  const [password, setPassword] = useState('');
  const [passError, setPassError] = useState();

  const handleName = (e) => {
    if(e.target.value.length > 8)  {
      setNameError("Please enter valid username, only 8 characters allowed...")
    } else {
      setNameError();
    }
  }
  const handlePassword = (e) => {
    // regex for password validation, start & end with /, i means capital or lower-case letter
    const regex = /^[A-Z0-9]+$/i;
    if(!regex.test(e.target.value))  {
      setPassError("Please enter valid username")
    } else {
      setPassError();
    }
  }

  return (
    

    <div style={{display:'flex', flexDirection:'column', gap:'10px', padding:'10px', backgroundColor: '#222', borderRadius:'5px',  maxWidth:'400px'}}>
        <h1>Form Validation using state</h1>
        <input className={nameError? 'error':''} onChange={handleName} type="text" placeholder='Enter name...' />
        <span className='errorMessage'>{nameError && nameError}</span>
        <input className={passError? 'error':''} onChange={handlePassword} type="text" placeholder='Enter password...' />
        <span className='errorMessage'>{passError && passError}</span>
        <button  disabled={nameError || passError}>Login</button>
    </div>
  )
}

export default FormValidation