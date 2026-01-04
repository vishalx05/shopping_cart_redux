import React from "react";

const Card = ({ item }) => {
  if (!item) return null; // safety check

  return (
    <div className="card bg-base-100 shadow-sm border">
      <figure>
        <img
          src={item.image}
          alt={item.title}
          className="h-60 object-contain p-4"
        />
      </figure>
        <p className="border border-b-0 border-gray-400"></p>

      <div className="card-body">
        <h2 className="card-title text-sm">
          {item.title}
        </h2>

        <p className="text-sm line-clamp-2">
          {item.description}
        </p>

        <div className="card-actions justify-between items-center">
          <div >

          <span className="font-bold px-4 text-xl">${item.price}</span>
          <span className="font-bold px-4">{item.rating}</span>

          </div>
          <div className="flex gap-4">


          <button className="btn bg-orange-400 btn-primary btn-sm">
            View Detail
          </button>

          <button className="btn btn-primary btn-sm">
            Buy Now
          </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
