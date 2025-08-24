import React, { useState } from 'react'

const RadioDropdown = () => {

    const [gender, setGender] = useState('female');
    const [city, setCity] = useState('Delhi');

  return (
    <div>
        <h1>Handle Radio and Dropdown</h1> <hr />
        <h2>Select your Gender: {gender} </h2>
        <input onChange={(event) => setGender(event.target.value)} checked={gender=="male"} value='Male' type="radio" id='male' name='gender' />
        <label htmlFor="male">Male</label>
        <input onChange={(event) => setGender(event.target.value)} checked={gender=="female"} value='Female' type="radio" id='female' name='gender' />
        <label htmlFor="female">Female</label>

        <br /> <hr />
        <h2>Select City: {city} </h2>
        <select name="" id="" onChange={(event)=>setCity(event.target.value)} defaultValue={"Delhi"}>
            <option value="Noida">Noida</option>
            <option value="Gurgaon">Gurgaon</option>
            <option value="Delhi">Delhi</option>
        </select>
    </div>
  )
}

export default RadioDropdown