import React from "react";
import { Link } from "react-router-dom";
import { IoLocationSharp } from "react-icons/io5";
import { LuSearch } from "react-icons/lu";

const Nav1 = () => {
  return (
    <div className="flex justify-evenly h-16 w-full">
      <Link to="/" className="flex items-center w-fit lg:mr-4 my-auto">
        <img src="src/pics/blacklogo.png" alt="zometoLogo" className="w-28" />
      </Link>
      <div className="pr-12 my-auto mx-0 w-4/6">
      <div className="grid mx-auto gap-0 grid-cols-3 my-1 w-full drop-shadow-md border rounded-lg">
        <div className="  h-12 rounded-l-lg bg-white">
          <div className="flex">
            <IoLocationSharp className="block align-bottom m-auto h-6 w-10 text-pink-400 pl-2 pr-1 text-lg" />

            <select
              name="HeadlineAct"
              id="HeadlineAct"
              className="m-auto w-11/12 rounded-l-lg h-12 bg-white text-gray-700 sm:text-sm outline-none"
            >
              <option value="">Surat</option>
              <option value="EC">Eric Clapton</option>
            </select>
          </div>
        </div>
        <div className="flex h-12 rounded-r-lg bg-white col-span-2">
          <p className="text-start text-gray-400 text-xl my-2 ">|</p>
          <LuSearch className="block align-bottom m-auto h-6 w-10 text-gray-500 px-2 text-lg" />
          <input
            type="text"
            name=""
            id=""
            className="flex h-12 rounded-lg justify-end bg-white w-11/12 border-none placeholder:text-gray-500 outline-none"
            placeholder="Search for restaurant, cuisine or a dish"
          />
        </div>
      </div>
      </div>
      

      <div className="flex w-fit text-center">
        <p className="my-auto mx-0 text-base p-2 cursor-pointer">Log in</p>
        <p className="my-auto ml-2 text-base p-2  cursor-pointer">Sign up</p>
      </div>
    </div>
  );
};

export default Nav1;
