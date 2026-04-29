import React from 'react'



const Filters = ({list}) => {

  
  return(
    <div className='flex my-auto'>
      {list && list.map((filter)=>(
          <div className='flex justify-center items-center my-2 mr-4 border px-2 py-1.5 rounded-md text-sm text-gray-500 border-gray-400 cursor-pointer hover:bg-slate-100' >{filter?.icon} {filter.name}</div>
      ))}
    </div>
  )
}

export default Filters