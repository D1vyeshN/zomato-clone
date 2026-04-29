import React from "react";
import { RiStarSFill } from "react-icons/ri";

const ExploreCard = ({ restaurant }) => {
  return (
    <div className="my-5 mx-1 box-border w-[350px] ">
      <a
        href="#"
        className="block rounded-2xl p-3 border border-white hover:shadow-lg hover:border hover:border-gray-200 shadow-indigo-100"
      >
        <div className="flex flex-col justify-center">
          <div className="relative">
          <img
            alt="Home"
            src={restaurant.info.image.url}
            className="h-56 w-full rounded-2xl flex mx-auto object-cover "
          />
          <div className="z-10 absolute bottom-3">{
            restaurant.bulkOffers.map((el)=>(
              <div className="px-1 py-0 rounded-sm text-white bg-blue-400">{el.text}</div>

            ))
          }</div>
          </div>
          <div className="mt-2 flex justify-between items-center">
            <div className=" font-semibold text-base">
              {restaurant.info.name}
            </div>
            <div className="bg-green-600 px-1.5 py-0.5 rounded-md text-sm text-white flex items-center gap-1">
              <RiStarSFill />
              {restaurant.info.rating?.aggregate_rating}
            </div>
          </div>
          <div className="flex justify-between mt-2 text-base text-gray-500">
            <div className="flex gap-2">
              {restaurant.info.cuisine
                .map((i) => <div className="font-normal">{i.name}</div>)
                .slice(0, 2)}
            </div>
            <div className="">{restaurant.info.costText?.text}</div>
          </div>

          <div className="mt-1 flex justify-end">
            <div className="text-xs">{restaurant.order?.deliveryTime}</div>
          </div>
          {
            restaurant?.distance && (<div>
              {restaurant.distance}
            </div>)
          }
          {restaurant?.bottomContainers.map((el) => (
            <>
              <div className="border-b w-full mt-2"></div>
              <div className="flex my-2">
                <img
                  src={el.image.url}
                  alt={el.text}
                  className="w-2/12 object-contain mr-2"
                />
                <p className="flex flex-wrap text-xs justify-center text-gray-500">
                  {el.text}
                </p>
              </div>
            </>
          ))}
        </div>
      </a>
    </div>
  );
};

export default ExploreCard;
