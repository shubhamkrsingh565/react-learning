import React, { useReducer } from 'react'

const emptyData = {
    name: '',
    password: '',
    email: '',
    city: '',
    address: '',
};

const reducer = (data, action) => {
    return {...data, [action.type]:action.val}
    // console.log(data, action);
}

const UseReducer = () => {
    const [state, dispatch] = useReducer(reducer, emptyData);
    console.log(state);
  return (
    <div>
        <h1>Use Reducer</h1>
        {/* use reducer perform costly task as compare to useState, so use it only for large form field or state. */}
        <div style={{display:'flex', flexDirection:'column',gap: 20,
            backgroundColor: "#222",
            maxWidth: "400px",
            padding: "10px",
            borderRadius: "10px",}}>
            <input type="text" placeholder='enter name' onChange={(event) => dispatch({val:event.target.value, type:"name"})} />
            <input type="text" placeholder='enter password' onChange={(event) => dispatch({val:event.target.value, type:"password"})}/>
            <input type="text" placeholder='enter email' onChange={(event) => dispatch({val:event.target.value, type:"email"})}/>
            <input type="text" placeholder='enter city' onChange={(event) => dispatch({val:event.target.value, type:"city"})}/>
            <input type="text" placeholder='enter address' onChange={(event) => dispatch({val:event.target.value, type:"address"})}/>

            <ul>
                <li>Name: {state.name}</li>
                <li>Password: {state.password}</li>
                <li>Email: {state.email}</li>
                <li>City: {state.city}</li>
                <li>Address: {state.address}</li>
            </ul>
            <button>Add Details</button>
        </div>
    </div>
  )
}

export default UseReducer