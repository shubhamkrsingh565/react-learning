import React, { useEffect, useState } from "react";
import { useNavigate } from 'react-router';

const APIIntegrate = () => {
  const [userData, setuserData] = useState([]);
  const [loading, setloading] = useState(false);
  const url = "http://localhost:3000/users";
  const navigate = useNavigate();

  useEffect(() => {
    setloading(true);
    setTimeout(() => {
      getUserdata();
    }, 2000);
  }, []);

  const getUserdata = async () => {
    
    let res = await fetch(url);
    res = await res.json();
    setuserData(res);
    setloading(false);
    // console.log(res);
  };
  const deleteUserdata = async (id) => {
    let res = await fetch(url+"/"+id, {
        method: "delete"
    });
    res = await res.json();
    if(res) {
        alert("record deleted");
        getUserdata();
    }
    // console.log(id);
  };

  const editUserdata =  (id) => {
    navigate('edit/'+id);
    // console.log(id)
  }

  //   console.log(userData);

  return (
    <div style={{marginTop:'10px'}}>
      <h2 style={{margin:'10px'}}>Integrating API</h2>

        <ul className="userList head">
          <li>Name</li>
          <li>Age</li>
          <li>Email</li>
          <li>Action</li>
        </ul>

      {!loading ? (
        userData &&
        userData.map((user, index) => (
          <ul key={index} className="userList">
            <li>{user.name}</li>
            <li> {user.age}</li>
            <li>{user.email}</li>
            <li><button style={{backgroundColor:'red', color:'white', padding:'5px', borderRadius:'4px', border:'none'}} onClick={() => deleteUserdata(user.id)}>Delete</button></li>
            <li><button style={{backgroundColor:'blueviolet', color:'white', padding:'5px', borderRadius:'4px', border:'none'}} onClick={() => editUserdata(user.id)}>Edit</button></li>
          </ul>
        ))
      ) : (
        <h3>Data Loading...</h3>
      )}
    </div>
  );
};

export default APIIntegrate;
