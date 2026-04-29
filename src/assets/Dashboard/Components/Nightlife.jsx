import React from 'react'
import Collections from '../Collections/Collections'
import Filtersbar from '../Filtersbar/Filtersbar'
import ExploreSec from '../ExploreSec/ExploreSec'
import { Dining_resto } from '../../../Data/Dining_resto'


const restaurantsList= Dining_resto;
const Nightlife = () => {
  return (
    <>
    <Collections/>
    <Filtersbar/>
    <ExploreSec list={restaurantsList} collectionName="Trending dining restaurants in Surat"/>
    </>
  )
}

export default Nightlife