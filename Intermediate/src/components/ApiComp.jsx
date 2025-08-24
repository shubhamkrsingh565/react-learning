import { Link, NavLink, Outlet } from "react-router";

const ApiComp = () => {
  return (
    <div className="college">
      <h1>API Page</h1>
      <h3>
        <Link to="/" className="link">
          Go back to Home
        </Link>
      </h3>
        <NavLink className='link' to=''>List</NavLink>
        <NavLink className='link' to='add'>Add User</NavLink>
        <NavLink className='link' to='use-api'>use API</NavLink>
        <Outlet/>
    </div>
  );
};

export default ApiComp;
