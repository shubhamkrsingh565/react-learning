import React, { useState } from 'react'

const UserAdd = () => {
    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [email, setEmail] = useState('');

    const createUser = async () => {
        const url = 'http://localhost:3000/users';
        let res =  await fetch(url, {
            method: 'Post',
            body: JSON.stringify({name, age, email})
        });
        res = await res.json();
        if(res) {
            alert("New user added")
        }

        console.log(name, age, email, res)
    }
  return (
    <div style={{display:"flex", flexDirection:"column",  gap: 10, alignItems:'center', justifyContent:'center'}}>
        <h1>Add New User</h1>
        <input type="text" placeholder='Enter name...' onChange={(e) => setName(e.target.value)} />
        <input type="text" placeholder='Enter age...' onChange={(e) => setAge(e.target.value)} />
        <input type="text" placeholder='Enter email...' onChange={(e) => setEmail(e.target.value)} />

        <button onClick={createUser}>Add User</button>
    </div>
  )
}

export default UserAdd