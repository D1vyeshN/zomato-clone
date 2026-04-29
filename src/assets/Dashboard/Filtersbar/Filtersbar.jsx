import React from 'react'
import Filters from './Filters'
import {LuSettings2} from 'react-icons/lu'

const filterarr=[{
  id:1,
  name:"Filters",
  icon:<LuSettings2/>
},{
  id:2,
  name:"Rating: 4.0+",
},{
  id:3,
  name:"Safe and Hygienic",
},{
  id:4,
  name:"Pure Veg",
},{
  id:5,
  name:"Delivery Time",
},{
  id:6,
  name:"Great Offers",
}]



const Filtersbar = () => {
  return (
    <div className='box-content w-full h-20 m-auto flex items-center justify-start sticky top-0 z-50 bg-white border-b'>
        <div>
        <Filters list={filterarr}/>
        </div>
    </div>
  )
}

export default Filtersbar