import React from "react";
import icon from "../assets/icon.png";
import { CiUser, CiSearch } from "react-icons/ci";
import { MdOutlineExplore } from "react-icons/md";
import { FiPlus } from "react-icons/fi";

const Navbar = () => {
  return (
    <header className="w-full bg-white shadow-sm sticky top-0 z-20">
      <div className="px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-md flex items-center justify-center">
              <img src={icon} alt="Revisela logo" className="w-full h-full" />
            </div>
            <h1 className="hidden sm:block text-lg font-semibold">revisela</h1>
          </div>

          <div className=" hidden md:flex lg:flex-1 justify-center">
            <div className="w-full max-w-[200px] md:max-w-[550px] relative">
              <input
                type="text"
                placeholder="Search for Quiz Sets, People, Subjects..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-1 focus:ring-sky-400 focus:outline-none text-sm"
              />
              <CiSearch
                size={20}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-3">
              <button className="hidden md:flex items-center gap-1 px-4 py-2 rounded-lg bg-purple-600 text-white text-sm hover:bg-purple-600/75 cursor-pointer">
                <MdOutlineExplore size={20} />
                Explore
              </button>
              <button className="hidden md:flex items-center gap-1 px-4 py-2 rounded-lg bg-sky-400 text-white text-sm hover:bg-sky-400/75 cursor-pointer">
                <FiPlus size={20} />
                Create
              </button>
              <div className="w-9 h-9 rounded-full bg-gray-200 hover:bg-gray-200/75 flex items-center justify-center text-sm font-medium cursor-pointer">
                <CiUser size={25} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
