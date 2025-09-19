import React from "react";
import { NavLink } from "react-router-dom";
import { CiHome } from "react-icons/ci";
import { CiFolderOn } from "react-icons/ci";
import { TbUsers } from "react-icons/tb";
import { CiBookmark } from "react-icons/ci";
import { VscHistory } from "react-icons/vsc";
import { RiDeleteBinLine } from "react-icons/ri";

const Sidebar = () => {
  const links = [
    { name: "Home", path: "/",icon: <CiHome  size={22}/>},
    { name: "My Library", path: "/dashboard" , icon:<CiFolderOn size={22}/>},
    { name: "Shared With Me", path: "/tasks", icon:<TbUsers size={22}/> },
    { name: "Bookmarked", path: "/calendar", icon:<CiBookmark size={22}/> },
    { name: "Recent", path: "/files",icon:<VscHistory size={22}/> },
    { name: "Trash", path: "/integrations",icon:<RiDeleteBinLine size={22}/> },
  ];

  return (
    <aside className="hidden md:block md:w-56 lg:w-64 p-4 h-[calc(100vh-4rem)] sticky top-16 overflow-y-auto border-r border-gray-200">

      <ul className="flex flex-col gap-2">
        {links.map((link) => (
          <li key={link.name}>
            <NavLink
              to={link.path}
              className={({ isActive }) =>
                `flex items-center gap-2 py-2 px-3 rounded-lg ${
                  isActive
                    ? "bg-sky-100 text-sky-700 font-medium"
                    : "hover:bg-gray-50"
                }`
              }
            >
              {link.icon}
              {link.name}
            </NavLink>
          </li>
        ))}
      </ul>

      <div className=" p-3 rounded-lg ">
        <button className="mt-3 w-full text-sm py-2 rounded-lg bg-blue-400 text-white cursor-pointer hover:bg-blue-400/75">
          Create a Class
        </button>
        <button className="mt-3 w-full text-sm py-2 rounded-lg bg-emerald-600 text-white cursor-pointer hover:bg-emerald-400/75">
          Join a Class
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
