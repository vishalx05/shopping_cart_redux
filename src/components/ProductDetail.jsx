import React from "react";
import { useSelector } from "react-redux";

const ProductDetail = () => {
    const product=useSelector(state=>state.product)
    console.log(product)
  if (!product) {
    return <div className="text-center mt-10">Product not found</div>;
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="grid md:grid-cols-2 gap-8">

        {/* IMAGE SECTION */}
        <div className="bg-base-100 rounded-lg shadow-md p-6 flex justify-center">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-96 object-contain"
          />
        </div>

        {/* PRODUCT INFO */}
        <div className="space-y-4">

          <h1 className="text-2xl font-bold">{product.title}</h1>

          <p className="text-sm text-gray-500 capitalize">
            Category: {product.category}
          </p>

          {/* PRICE & DISCOUNT */}
          <div className="flex items-center gap-4">
            <span className="text-3xl font-bold text-primary">
              ${product.price}
            </span>

            {product.discount && (
              <span className="badge badge-secondary">
                {product.discount}% OFF
              </span>
            )}
          </div>

          {/* RATING */}
          <div className="flex items-center gap-2">
            <div className="rating rating-sm">
              {[1, 2, 3, 4, 5].map((star) => (
                <input
                  key={star}
                  type="radio"
                  className="mask mask-star-2 bg-orange-400"
                  checked={star <= Math.round(product.rating || 0)}
                  readOnly
                />
              ))}
            </div>
            <span className="text-sm">
              ({product.rating || "No rating"})
            </span>
          </div>

          {/* DESCRIPTION */}
          <p className="text-gray-600 leading-relaxed">
            {product.description}
          </p>

          {/* ACTION BUTTONS */}
          <div className="flex gap-4 pt-4">
            <button className="btn btn-primary">
              Add to Cart
            </button>
            <button className="btn btn-outline">
              Buy Now
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
