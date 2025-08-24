import React, { useState } from 'react'

const UpdateObjectInState = () => {
    const [data, setData] = useState({
        name: "Shubham Kumar Singh", 
        address: {
            city: "Delhi",
            country: "India"
        }
    });

    const handleName = (value) => {
        data.name = value;
        setData({...data})
        // console.log(value, data)
    }
    const handleCity = (value) => {
        data.address.city = value;
        setData({...data})
        console.log(data)
    }

  return (
    <div>
        <h2>Updating Objects in State</h2>

        <input type="text" placeholder='update name' onChange={(event) => handleName(event.target.value)} />
        <input type="text" placeholder='update city' onChange={(event) => handleCity(event.target.value)} />
        <h3>Name: <span style={{color: "#777"}}>{data.name}</span></h3>
        <h3>City: <span style={{color: "#777"}}>{data.address.city}</span></h3>
        <h3>Name: <span style={{color: "#777"}}>{data.address.country}</span></h3>
    </div>
  )
}

export default UpdateObjectInState