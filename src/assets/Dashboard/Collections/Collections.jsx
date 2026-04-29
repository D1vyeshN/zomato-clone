import React from 'react'
import Slider from "react-slick";
import NextArrow from "../Filtersbar/NextArrow";
import PrevArrow from "../Filtersbar/PrevArrow";
import CollectionCard from './CollectionCard';

const itms = [
    {
      id: 1,
      sorc: "https://b.zmtcdn.com/data/collections/4531ccbcfd8b86011b48929470daee3e_1686316381.png",
      name: "13 Unmissable Gujarati Delicacies",
    },
    {
      id: 2,
      sorc: "https://b.zmtcdn.com/data/collections/61d06b1dc0a478a6216bcf07ff8b2d67_1687781175.jpg",
      name: "11 Great Cafes",
    },
    {
      id: 3,
      sorc: "https://b.zmtcdn.com/data/collections/92aaa9b449d0e05e0d118b5a0fa8fadd_1682856493.png",
      name: "9 Local Favourite Places",
    },
    {
      id: 4,
      sorc: "https://b.zmtcdn.com/data/collections/293255cbfe49f4ebdb244c1bfc3a0f74_1687783029.jpg",
      name: "7 Serene Rooftop Places",
    },
    {
      id: 5,
      sorc: "https://b.zmtcdn.com/data/collections/b3c25f31e72bfefcfbbaba04ffc81f30_1687877898.png",
      name: "8 Premium Coffee Shops",
    },
    {
      id: 6,
      sorc: "https://b.zmtcdn.com/data/collections/3b1f56c1936a6bfa702efd28188ebe6f_1688043047.png",
      name: "9 Places for Bingeworthy Desserts",
    },
    {
      id: 7,
      sorc: "https://b.zmtcdn.com/data/collections/9e73ab453b81b26a5381b592d41a8f78_1680858001.png",
      name: "Live Sports Screenings",
    },
    
  ];

const settings = {
    infinite: false,
    slidesToShow: 4,
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
  };

const Collections = () => {
  return (
    <div className=" box-content w-full bg-[#f8f8f8] px-40 py-10 ">
      <div className="box-border w-full">
        <div className="pb-4 font-medium text-3xl">Collections</div>
        <div className="py-2 font-normal text-xl">Explore curated lists of top restaurants, cafes, pubs, and bars in Surat, based on trends</div>
        <Slider {...settings}>
          {itms.map((el) => (
            <CollectionCard el={el} />
          ))}
        </Slider>
      </div>
    </div>
  )
}

export default Collections