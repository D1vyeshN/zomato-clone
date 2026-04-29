import React from 'react'

const card = ({pic,heading,para}) => {
  return (
    <div><a href="#" className="block m-3 my-10 w-[350px] rounded-lg shadow-sm shadow-indigo-200 transition duration-500 hover:scale-105 border">
    <div>
    <img
      alt="Home"
      src={pic}
      className="relative top-0 left-0 h-40 w-full rounded-t-md object-cover -z-[1]"
    />
  
    <div className="flex flex-col justify-center align-middle p-4 -mt-5 h-[80px] w-full bg-slate-100 rounded-b-lg z-[1]">
      <h2 className=' px-1 text-2xl'>{heading}</h2>
      <p className=' px-1 text-base text-gray-600'>{para}</p>
    </div>
    </div>
  </a></div>
  )
}

export default card