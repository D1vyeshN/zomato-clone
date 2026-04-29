import React from 'react'
import Filtersbar from '../Filtersbar/Filtersbar'
import Menusbar from '../Filtersbar/Menusbar'
import TopBrands from '../TopBrands/TopBrands'
import ExploreSec from '../ExploreSec/ExploreSec'
import { restaurants } from '../../../Data/Restaurants'


const restaurantsList= restaurants;
const Delivery = () => {
  return (
    <>
        <Filtersbar/>
        <Menusbar/>
        <TopBrands/>
        <ExploreSec list={restaurantsList} collectionName="Delivery Restaurants in Surat"/>
    </>
  )
}

export default Delivery