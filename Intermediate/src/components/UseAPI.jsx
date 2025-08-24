import React, { Suspense, use } from "react";

const fetchData = () =>
  fetch("https://dummyjson.com/users")
    .then((res) => res.json());

const userResource = fetchData();
const UseAPI = () => {
  return (
    <div>
      <div>
        <h1>use API in React</h1>
        <Suspense fallback={<p>Loading...</p>}>
        <Users userResource={userResource} />

        </Suspense>
      </div>
    </div>
  );
};

const Users = ({userResource}) => {
    // console.log(userResource)
    const userData = use(userResource);
    // console.log(userData)

  return (
    <div>
        <h2>Users List</h2>
        {
            userData?.users?.map((user) => (
                <p>{user.firstName}</p>
            ))
        }
    </div>
  );
};

export default UseAPI;
