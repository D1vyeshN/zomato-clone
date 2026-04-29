import React from "react";

const CollectionCard = ({ el }) => {
  return (
    <div className="my-1 mr-1 w-64 h-80 rounded-lg shadow-inner relative overflow-hidden">
      <img
        src={el.sorc}
        alt={el.name}
        className="box-content overflow-hidden rounded-lg w-64 h-80 object-cover absolute -z-10 "
      />
      <div className="w-full h-full bg-gradient-to-t from-black/60 absolute">
        <p className="text-base z-20 text-white absolute top-64 p-1.5 ">{el.name}</p>
      </div>
    </div>
  );
};

export default CollectionCard;
