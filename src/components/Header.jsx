import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white px-4 shadow-md py-4 px-6">
      <nav className="max-w-6xl mx-auto flex justify-center gap-8 text-gray-800 font-medium">
        <Link to={'/'}>Home</Link>
        <Link to={"/about"}>About</Link>
        <Link to={"/contact"}>Contact</Link>
        <Link to={"/skills"}>Skills</Link>
        <Link to={"/projects"}>Projects</Link>
      </nav>
    </header>
  );
};

export default Header;
