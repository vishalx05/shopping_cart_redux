import React from "react";
import { useDispatch } from "react-redux";
import { addProduct } from "../redux/features/productDetailSlice";
import { Navigate, useNavigate } from "react-router-dom";
import { addToCollection } from "../redux/features/collectionSLice";
const Card = ({ item }) => {
  const navigate=useNavigate()
  const dispatch=useDispatch()
  if (!item) return null; // safety check
  const viewDetail=(data)=>{

      dispatch(addProduct(data))
      navigate(`/product-detail/${data.id}`)
  }

  const addCollection=(item)=>{
      dispatch(addToCollection(item))
      console.log("added")
  }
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

          <span className="font-bold px-4 text-xl">₹{item.price}</span>
        <div className="flex items-center gap-2">

         <div className="rating rating-sm">
            {[1,2,3,4,5].map((star)=>(
              <input type="radio" checked={star<=Math.round(item.rating || 0)} readOnly key={star} className="mask mask-star-2 bg-orange-400" />
            ))

            }
         </div>
          <span className="text-sm">
              ({item.rating || "No rating"})
            </span>
        </div>

          </div>
          <div className="flex gap-4">


          <button onClick={()=>viewDetail(item)} className="btn bg-orange-400 btn-primary btn-sm">
            View Detail
          </button>

          <button onClick={()=>addCollection(item)} className="btn btn-primary btn-sm">
            Add To Cart
          </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
