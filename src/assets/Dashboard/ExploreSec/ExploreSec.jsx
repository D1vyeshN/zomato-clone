import React from 'react'
import ExploreCard from './ExploreCard'

const ExploreSec = ({list,collectionName}) => {
  return (
    <div className='w-full'>
        <div className='py-6 font-medium text-3xl'>{collectionName}</div>
        <div className='flex flex-wrap box-content justify-between'>
            {list.map((restaurant)=>(
                <ExploreCard restaurant={restaurant}/>
            ))}
        </div>
    </div>
  )
}

export default ExploreSec