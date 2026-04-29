import React from 'react'

const Menus = ({el}) => {
  return (
    <div className='flex justify-center items-center flex-col'>
      <img src={el.sorc} alt={el.name} className='box-content rounded-full w-36 p-2.5' />
      <p className='text-lg '>{el.name}</p>
    </div>
  )
}

export default Menus