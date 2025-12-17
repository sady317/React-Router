import React from "react";
import { Link } from "react-router";

function Navbar() {
  return (
    <>
      <ul className="flex items-center justify-center text-2xl gap-8 my-6">
        <Link to="/">
          {" "}
          <li className="cursor-pointer">Home</li>
        </Link>
        <Link to="/about">
          {" "}
          <li className="cursor-pointer">About</li>
        </Link>
        <Link to="/contact">
          {" "}
          <li className="cursor-pointer">Contact</li>
        </Link>
      </ul>
    </>
  );
}

export default Navbar;
