/* eslint-disable no-unused-vars */
import { useActionState } from "react";

const FormValiduseAction = () => {
  const handleLogin = (prevData, formData) => {
    let name = formData.get("name");
    let password = formData.get("password");
    let regex = /^[A-Z0-9]+$/i;

    if (!name || name.length > 8) {
      return {
        error: "Name should not be empty and contain more than 8 characters.",name, password
      };
    } else if (!regex.test(password)) {
      return { error: "Password can contain only numbers and alphabets...",name, password };
    } else {
      return { message: "Login successful...",name, password };
    }
  };
  const [data, action, pending] = useActionState(handleLogin);
  console.log(data);
  return (
    <div style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
            backgroundColor: "#222",
            maxWidth: "400px",
            padding: "10px",
            borderRadius: "10px",
          }}>
      <h1>Form Validation using useActionState</h1>
      <div>
        <form
          action={action}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
            backgroundColor: "#222",
            maxWidth: "400px",
            // padding: "10px",
            borderRadius: "10px",
          }}
        >
          <input defaultValue={data?.name} type="text" placeholder="Enter user name..." name="name" />
          <input
          defaultValue={data?.password}
            type="text"
            placeholder="Enter user password..."
            name="password"
          />
          {data?.message && <span style={{color:'green'}}>{data?.message}</span>}
          {data?.error && <span style={{color:'red'}}>{data?.error}</span>}
          <button>Login</button>
        </form>
      </div>
    </div>
  );
};

export default FormValiduseAction;
