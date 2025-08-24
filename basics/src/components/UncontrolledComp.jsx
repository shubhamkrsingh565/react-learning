import React, { useRef } from "react";

const UncontrolledComp = () => {

    const userRef = useRef();
    const passwordRef = useRef();

  const handleForm = (e) => {
    e.preventDefault();
    const user = document.querySelector("#user").value;
    const password = document.querySelector("#password").value;
    console.log(user, password);
  };

  const handleFormRef = (e) => {
    e.preventDefault();
    const user = userRef.current.value;
    const password = passwordRef.current.value;
    console.log(user, password);
  };

  return (
    <div>
      <div>
        <h2>Uncontrolled Component</h2>
        <form
          action=""
          method="POST"
          onSubmit={handleForm}
          style={{ display: "flex", gap: "5px" }}
        >
          <input type="text" id="user" placeholder="enter user name" /> <br />{" "}
          <br />
          <input
            type="password"
            id="password"
            placeholder="enter user password"
          />{" "}
          <br />
          <br />
          <button>Submit</button>
        </form>
      </div>
      <div>
        <h2>Uncontrolled Component with useRef</h2>
        <form
          action=""
          method="POST"
          onSubmit={handleFormRef}
          style={{ display: "flex", gap: "5px" }}
        >
          <input type="text" ref={userRef} id="userRef" placeholder="enter user name" /> <br />{" "}
          <br />
          <input
            type="password"
            ref={passwordRef}
            id="passwordRef"
            placeholder="enter user password"
          />{" "}
          <br />
          <br />
          <button>Submit with Ref</button>
        </form>
      </div>
    </div>
  );
};

export default UncontrolledComp;
