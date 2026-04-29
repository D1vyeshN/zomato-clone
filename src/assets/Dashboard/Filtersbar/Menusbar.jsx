import React from "react";
import Menus from "./Menus";
import Slider from "react-slick";
import NextArrow from "./NextArrow";
import PrevArrow from "./PrevArrow";

const itms = [
  {
    id: 1,
    sorc: "https://b.zmtcdn.com/data/o2_assets/d0bd7c9405ac87f6aa65e31fe55800941632716575.png",
    name: "Pizza",
  },
  {
    id: 2,
    sorc: "https://b.zmtcdn.com/data/dish_images/ccb7dc2ba2b054419f805da7f05704471634886169.png",
    name: "Burger",
  },
  {
    id: 3,
    sorc: "https://b.zmtcdn.com/data/dish_images/d19a31d42d5913ff129cafd7cec772f81639737697.png",
    name: "Biryani",
  },
  {
    id: 4,
    sorc: "https://b.zmtcdn.com/data/dish_images/d5ab931c8c239271de45e1c159af94311634805744.png?",
    name: "Cake",
  },
  {
    id: 5,
    sorc: "https://b.zmtcdn.com/data/o2_assets/fc641efbb73b10484257f295ef0b9b981634401116.png?",
    name: "Sandwich",
  },
  {
    id: 6,
    sorc: "https://b.zmtcdn.com/data/dish_images/c2f22c42f7ba90d81440a88449f4e5891634806087.png?",
    name: "Rolls",
  },
  {
    id: 7,
    sorc: "https://b.zmtcdn.com/data/o2_assets/019409fe8f838312214d9211be010ef31678798444.jpeg?",
    name: "North Indian",
  },
  {
    id: 8,
    sorc: "https://b.zmtcdn.com/data/o2_assets/52eb9796bb9bcf0eba64c643349e97211634401116.png?",
    name: "Thali",
  },
  {
    id: 9,
    sorc: "https://b.zmtcdn.com/data/o2_assets/8dc39742916ddc369ebeb91928391b931632716660.png?",
    name: "Dosa",
  },
  {
    id: 10,
    sorc: "https://b.zmtcdn.com/data/o2_assets/5dbdb72a48cf3192830232f6853735301632716604.png?",
    name: "Momos",
  },
  {
    id: 11,
    sorc: "https://b.zmtcdn.com/data/dish_images/91c554bcbbab049353a8808fc970e3b31615960315.png?",
    name: "Noodles",
  },
];

const settings = {
  infinite: false,
  slidesToShow: 6,
  slidesToScroll: 1,
  nextArrow: <NextArrow />,
  prevArrow: <PrevArrow />,
};

const Menusbar = () => {
  return (
    <div className=" box-content w-full bg-[#f8f8f8] px-40 py-10 relative">
      <div className="box-border w-full ">
        <div className="pb-6 font-medium text-3xl">
          Inspiration for your first order
        </div>
        <Slider {...settings}>
          {itms.map((el) => (
            <Menus el={el} />
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default Menusbar;
