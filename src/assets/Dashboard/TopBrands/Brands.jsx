import React from 'react'

const Brands = ({el}) => {
  return (
    <div className='flex justify-center items-center flex-col'>
      <img src={el.sorc} alt={el.name} className='box-content rounded-full w-36 p-1 m-2.5 shadow-lg border' />
      <p className='text-lg '>{el.name}</p>
    </div>
  )
}

export default Brands