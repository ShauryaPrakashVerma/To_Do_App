import React from "react";
import { NavLink } from "react-router-dom";
import { Folder, Ellipsis, Pencil } from "lucide-react";

const RightContent = () => {
  return (
    <div className="bg-gray-400 h-full w-full rounded-tl-3xl p-10">
      <h2 className="text-3xl font-bold font-serif">Recent Folders</h2>
      <nav className="h-10 w-full flex items-center gap-10 m-2 font-serif">
        <a href="" >Today</a>
        <a href="">This Week</a>
        <a href="">Older</a>
      </nav>

      <div className=" h-50 mb-10 flex gap-5">
        <div className="card h-full p-4 bg-green-300 w-65 rounded-2xl">
          <div className=" flex justify-between mb-13">
            <Folder size={50} strokeWidth={2} />
            <button className="flex">
              <Ellipsis size={30} />
            </button>
          </div>
          <h4 className="text-3xl ml-2">Title</h4>
          <small className="ml-2">22/10/2026</small>
        </div>

        <div className="card h-full p-4 bg-green-300 w-65 rounded-2xl">
          <div className=" flex justify-between mb-13">
            <Folder size={50} strokeWidth={2} />
            <button className="flex">
              <Ellipsis size={30} />
            </button>
          </div>
          <h4 className="text-3xl ml-2">Title</h4>
          <small className="ml-2">22/10/2026</small>
        </div>
      </div>

      <h2 className="text-3xl font-bold font-serif">My Notes</h2>
      <nav className="h-10 w-full flex items-center gap-10 m-2 font-serif">
        <a href="">Today</a>
        <a href="">This Week</a>
        <a href="">Older</a>
      </nav>

      <div className=" h-80 mb-10 flex gap-5">
        <div className="card h-full p-6 bg-green-300 w-65 rounded-2xl">
          <small className="my-2">22/10/2026</small>
          <div className="flex justify-between items-center border-b border-gray-500 my-2 pb-2">
            <h4 className="text-3xl">Title</h4>
            <Pencil size={25} strokeWidth={3} />
          </div>
          <p className="text-justify">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque
            natus, ipsa facere molestiae assumenda ut corrupti totam soluta
            laudantium cum!
          </p>
        </div>

        <div className="card h-full p-6 bg-green-300 w-65 rounded-2xl">
          <small className="my-2">22/10/2026</small>
          <div className="flex justify-between items-center border-b border-gray-500 my-2 pb-2">
            <h4 className="text-3xl">Title</h4>
            <Pencil size={25} strokeWidth={3} />
          </div>
          <p className="text-justify">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque
            natus, ipsa facere molestiae assumenda ut corrupti totam soluta
            laudantium cum!
          </p>
        </div>
      </div>
    </div>
  );
};

export default RightContent;
