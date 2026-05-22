import React from "react";
import { Link } from "react-router-dom";
import { LuSearch } from "react-icons/lu";
import { IoLocationSharp } from "react-icons/io5";
import { FcSmartphoneTablet } from "react-icons/fc";

const Nav = () => {
  return (
    <>
      <section className="flex flex-col">
        <div className=" bg-[url(src/pics/banner.png)] w-[100%] h-[61vh] bg-cover bg-no-repeat">
            {/* Navbar */}
          <div className="flex flex-row justify-between w-full h-20 text-white">
            <div className="flex justify-start text-justify ml-48  ">
              <FcSmartphoneTablet className="block m-auto h-6 w-8 text-black text-lg" />
              <p className="my-auto pr-3 cursor-pointer">Get the App</p>
            </div>
            <div className="flex justify-self-end mr-48">
              <p className="m-auto mx-3 text-lg p-3 cursor-pointer">
                Investor Relations
              </p>
              <p className="m-auto mx-3 text-lg p-3 cursor-pointer">
                Add restaurant
              </p>
              <Link to="/dashboard" className="m-auto mx-3 text-lg p-3 cursor-pointer">Explore</Link>
              <p className="m-auto mx-3 text-lg p-3 cursor-pointer">Log in</p>
              <p className="m-auto mx-3 text-lg p-3 cursor-pointer">Sign up</p>
            </div>
          </div>
          <div className="flex flex-col  w-full h-96">
            <div className="flex flex-col align-middle w-full h-full mt-4">
              <img
                src="src/pics/zometo_logo.png"
                alt="logo"
                className=" mx-auto my-8 w-1/5 justify-center"
              />
              <p className="text-4xl mx-auto text-white">
                Discover the best food & drinks in Surat
              </p>
              <div className="grid grid-cols-1 mx-auto gap-0 lg:grid-cols-3 lg:gap-0 my-8 w-2/4">
                <div className="  h-14 rounded-l-lg bg-gray-200">
                  <div className="flex">
                    <IoLocationSharp className="block align-bottom m-auto h-6 w-10 text-pink-400 pl-2 pr-1 text-lg" />

                    <select
                      name="HeadlineAct"
                      id="HeadlineAct"
                      className="m-auto w-11/12 rounded-l-lg h-14 bg-gray-200 text-gray-700 sm:text-sm outline-none"
                    >
                      <option value="">Surat</option>
                      <option value="EC">Eric Clapton</option>
                    </select>
                  </div>
                </div>
                <div className="flex h-14 rounded-r-lg bg-gray-200 lg:col-span-2">
                  <p className="text-start text-gray-400 text-xl my-3 ">|</p>
                  <LuSearch className="block align-bottom m-auto h-6 w-10 text-gray-500 px-2 text-lg" />
                  <input
                    type="text"
                    name=""
                    id=""
                    className="flex h-14 rounded-lg justify-end bg-gray-200 w-11/12 border-none placeholder:text-gray-500 outline-none"
                    placeholder="Search for restaurant, cuisine or a dish"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Nav;
