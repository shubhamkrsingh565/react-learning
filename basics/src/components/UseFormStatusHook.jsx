import React from "react";
import { useFormStatus } from "react-dom";

const UseFormStatusHook = () => {
  const handleSubmit = async () => {
    await new Promise((res) => setTimeout(res, 2000));
    console.log("submit");
  };
  return (
    <div>
      <form action={handleSubmit}>
        <CustomForm handleSubmit={handleSubmit} />
      </form>
    </div>
  );
};

const CustomForm = () => {
  const { pending } = useFormStatus();
  console.log(pending);
  return (
    <div>
      <h2>useFormStatus Hook</h2>
      <input type="text" placeholder="Enter Name" /> <br /> <br />
      <input type="text" placeholder="Enter Password" /> <br /> <br />
      <button disabled={pending}>{pending ? 'Submitting...': 'Submit'}</button>
    </div>
  );
};

export default UseFormStatusHook;
