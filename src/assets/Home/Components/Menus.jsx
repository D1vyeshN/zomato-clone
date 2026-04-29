import React from "react";
import Card from "./card";

const Menus = () => {
  let lists = [
    {
      path: "src/pics/orderonline.png",
      heading: "Order Online",
      para: "Stay home and order to your doorstep",
    },
    {
      path: "src/pics/dining.png",
      heading: "Dining",
      para: "View the city's favourite dining venues",
    },
    {
      path: "src/pics/nightclub.png",
      heading: "Nightlife and Clubs",
      para: "Explore the city's top nightlife outlets",
    },
  ];
  return (
    <>
      <div className="flex justify-center">
        {lists.map((items, i) => (
          <Card pic={items.path} key={i} para={items.para} heading={items.heading}/>
        ))}
      </div>
    </>
  );
};

export default Menus;
