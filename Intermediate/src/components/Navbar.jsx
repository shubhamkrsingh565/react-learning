import React from "react";
import { Link, Outlet } from "react-router";
import "../App.css";

const Navbar = () => {
  return (
    <div>
      <div className="navbar">
        <div className="logo">
          <Link className="link" to="/">
            Logo
          </Link>
        </div>
        <div className="navlink">
          <ul>
            <li>
              <Link className="link" to="/">
                Color
              </Link>
            </li>
            <li>
              <Link className="link" to="/form">
                Form
              </Link>
            </li>
            <li>
              <Link className="link" to="/usereducer">
                useReducer
              </Link>
            </li>
            <li>
              <Link className="link" to="/lazyloading">
                Lazy Loading
              </Link>
            </li>
            <li>
              <Link className="link" to="/contextapi">
                Context API
              </Link>
            </li>
            <li>
              <Link className="link" to="/api">
                API
              </Link>
            </li>
            <li>
              <Link className="link" to="/college">
                College
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <Outlet/>
    </div>
  );
};

export default Navbar;
