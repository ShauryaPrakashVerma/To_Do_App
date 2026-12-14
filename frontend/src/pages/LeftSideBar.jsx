import React from "react";
import { NavLink } from "react-router-dom";
import { House, StickyNotes } from 'lucide-react'

const LeftSideBar = () => {
  return (
    <div className="h-full w-70 bg-black flex flex-col p-5">
      <div className="flex gap-2 border-b border-white py-4">
        <House size={24} strokeWidth={3} className="text-white"/>
        <NavLink to="/" className="text-white">
          Home
        </NavLink>
      </div>

      <div className="flex gap-2 border-b border-white py-4">
        <StickyNotes size={24} strokeWidth={3} className="text-white"/>
        <NavLink to="/allnotes" className="text-white">
          All Notes
        </NavLink>
      </div>



    </div>
  );
};

export default LeftSideBar;
