import React from "react";
import { NavLink } from "react-router-dom";
import { NotepadText, Menu } from "lucide-react";

const Navbar = () => {
  return (
    <div className="h-33 w-screen bg-black flex justify-between items-center px-5">
      <div className="flex gap-30">
        <NotepadText size={35} className="text-white" />
        <h1 className="text-white text-3xl font-bold font-serif">NOTES</h1>
      </div>

      <div className="flex">
        <form>
          <input
            type="text"
            placeholder="Search here"
            className="bg-white py-1 px-3"
          />
          <button className="bg-green-400 px-3 py-1">Search</button>
        </form>
      </div>

      <button>
        <Menu size={35} strokeWidth={3} className="text-white" />
      </button>
    </div>
  );
};

export default Navbar;
