import React from "react";
import { RiMoreLine } from "react-icons/ri";
import user from "../assets/user.png";

const Card = ({ title, description, tags, author, rating }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-4 border hover:border-sky-500 flex flex-col gap-4 cursor-pointer">
      <div className="flex justify-between">
        <h1>{title}</h1>

        <button className="hover:bg-gray-400 rounded-full p-1 cursor-pointer">
          <RiMoreLine size={15} className="font-bold" />
        </button>
      </div>

      <div className="text-sm text-gray-500 flex flex-col gap-4">
        <p>{description}</p>
        <p>{tags.join(", ")}</p>
      </div>

      <div className="flex gap-2">
        <div className="bg-gray-400 rounded-full p-1">
          <img src={user} alt="" className="w-10" />
        </div>
        <div>
          <p>{author}</p>
          <div className="flex items-center gap-1 mb-2">
            {[...Array(5)].map((_, idx) => (
              <svg
                key={idx}
                xmlns="http://www.w3.org/2000/svg"
                fill={idx < rating ? "gold" : "gray"}
                viewBox="0 0 20 20"
                width={15}
                height={15}
                className="inline-block"
              >
                <path d="M10 15l-5.878 3.09 1.122-6.545L.488 6.91l6.561-.955L10 0l2.951 5.955 6.561.955-4.756 4.635 1.122 6.545z" />
              </svg>
            ))}
            <span className="text-xs text-gray-500 ml-2">({rating}.0)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
