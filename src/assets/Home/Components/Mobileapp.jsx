import React from "react";
import Email from "../Components/Email";

const Mobileapp = () => {
  

  return (
    <section className=" flex flex-row justify-center items-center my-4 w-full h-[70vh] bg-[#FFFBF7]">
      <div className="flex">
        <div className="w-2/5 my-auto">
          <img
            src="src/pics/mobilePic.png"
            alt="mobile"
            className=" w-64 my-auto "
          />
        </div>
        <div className="flex flex-col justify-evenly p-6 w-4/5 h-full">
          <h1 className="text-5xl">Get the Zometo app</h1>
          <p className="flex w-auto py-3 text-lg flex-wrap">
            We will send you a link, open it on your phone to download the app
          </p>

          <Email />

          {/* App stores */}
          <div className="my-auto ">
            <p className="text-gray-400 my-4">Download app from</p>
            <div className="flex justify-between w-[20vw] ">
              <img
                src="src/pics/googlePlay.png"
                alt="Google play"
                className="object-contain w-36 "
              />
              <img
                src="src/pics/appStore.png"
                alt="App Store"
                className=" w-36 mx-2"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Mobileapp;
