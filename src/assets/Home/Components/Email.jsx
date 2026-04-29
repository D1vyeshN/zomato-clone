import React from "react";
import { useState } from "react";

const Email = () => {
  const [check, setCheck] = useState("email");
  return (
    <>
      {/* email & phone radio btn  */}
      <div className="flex w-64  text-lg ">
        <div className="flex justify-center pr-6">
          <input
            type="radio"
            id="email"
            name="fav_type"
            onClick={(e) => setCheck(e.target.id)}
            className="my-auto w-4 h-4 cursor-pointer accent-red-500 "
            defaultChecked
          />
          <label htmlFor="email" className="px-2">
            Email
          </label>
        </div>
        <div className="flex justify-center px-6">
          <input
            type="radio"
            id="phone"
            name="fav_type"
            onClick={(e) => setCheck(e.target.id)}
            className="my-auto w-4 h-4 cursor-pointer accent-red-500 "
          />
          <label htmlFor="phone" className="px-2">
            Phone
          </label>
        </div>
      </div>

      {/* input of email or phone  */}

      {check == "email" && (
        <div className="flex w-full p-2 -ml-2 ">
          <input
            type="email"
            name=""
            id=""
            className="w-3/5 h-12 rounded-md outline-slate-400 border placeholder:p-2 placeholder:text-lg active:first-letter:p-2"
            placeholder="Email"
          />
          <input
            type="button"
            value="Share App Link"
            className="w-2/5 h-12 bg-[#ef4f5f] text-white rounded-md mx-2 cursor-pointer hover:bg-[#c4414e]"
          />
        </div>
      )}
      {check == "phone" && (
        <div className="flex w-full p-2 -ml-2 ">
          <div className="group group-hover:outline-red-500 flex h-12 box-border w-3/5 p-2 justify-center items-center rounded-lg border bg-white">
            <div className="flex h-8 mr-0">
              <select
                name="contry-code"
                id="contry-code"
                className="w-full h-full outline-none "
              >
                <option value="+91">+91</option>
                <option value="+60">+60</option>
                <option value="+63">+63</option>
                <option value="+94">+94</option>
                <option value="+1">+1</option>
              </select>
              <div className="border mx-2"></div>

            </div>
            <div className="h-8 flex ml-0 rounded-l-none">
              <input
                type="email"
                name=""
                id=""
                className="w-full h-full rounded-l-none outline-none placeholder:p-2 placeholder:text-lg active:first-letter:p-2"
                placeholder="type here..."
              />
            </div>
          </div>
          <input
            type="button"
            value="Share App Link"
            className="w-2/5 h-12 bg-[#ef4f5f] text-white rounded-md mx-2 cursor-pointer hover:bg-[#c4414e]"
          />
        </div>
      )}
    </>
  );
};

export default Email;
