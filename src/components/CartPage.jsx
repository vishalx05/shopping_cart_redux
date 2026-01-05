import { useDispatch, useSelector } from "react-redux";
import {
  incrementQty,
  decrementQty,
  removeCollection,
  clearCollection
} from "../redux/features/collectionSLice";

import { FaPlus, FaMinus, FaTrash } from "react-icons/fa";

const CartPage = () => {
  const dispatch = useDispatch();
  const items = useSelector(state => state.collection.items);

  // totals
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const TAX_RATE = 0.18;
  const DISCOUNT_RATE = 0.1;

  const tax = subtotal * TAX_RATE;
  const discount = subtotal * DISCOUNT_RATE;
  const grandTotal = subtotal + tax - discount;

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Your cart is empty 🛒
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto bg-white rounded-lg shadow p-6">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Shopping Cart</h1>
          <button
            onClick={() => dispatch(clearCollection())}
            className="text-red-600 hover:underline"
          >
            Clear Cart
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="p-3 text-left">Product</th>
                <th className="p-3">Price</th>
                <th className="p-3">Qty</th>
                <th className="p-3">Total</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>

            <tbody>
              {items.map(item => (
                <tr key={item.id} className="border-b">
                  {/* Product */}
                  <td className="p-3 flex items-center gap-4">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-16 h-16 object-cover rounded"
                    />
                    <span className="font-medium">{item.title}</span>
                  </td>

                  {/* Price */}
                  <td className="p-3 text-center">₹{item.price}</td>

                  {/* Quantity */}
                  <td className="p-3">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => dispatch(decrementQty({ id: item.id }))}
                        className="p-2 bg-gray-200 rounded hover:bg-gray-300"
                      >
                        <FaMinus size={12} />
                      </button>

                      <span className="w-6 text-center">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => dispatch(incrementQty({ id: item.id }))}
                        className="p-2 bg-gray-200 rounded hover:bg-gray-300"
                      >
                        <FaPlus size={12} />
                      </button>
                    </div>
                  </td>

                  {/* Row Total */}
                  <td className="p-3 text-center font-semibold">
                    ₹{item.price * item.quantity.toFixed(2)}
                  </td>

                  {/* Remove */}
                  <td className="p-3 text-center">
                    <button
                      onClick={() => dispatch(removeCollection({ id: item.id }))}
                      className="text-red-500 hover:text-red-700"
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Summary */}
        <div className="mt-8 flex justify-end">
          <div className="w-full max-w-sm bg-gray-50 p-5 rounded-lg">
            <div className="flex justify-between mb-2">
              <span>Subtotal</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>

            <div className="flex justify-between mb-2">
              <span>Tax (18%)</span>
              <span>₹{tax.toFixed(2)}</span>
            </div>

            <div className="flex justify-between mb-2 text-green-600">
              <span>Discount (10%)</span>
              <span>-₹{discount.toFixed(2)}</span>
            </div>

            <hr className="my-3" />

            <div className="flex justify-between text-lg font-bold">
              <span>Grand Total</span>
              <span>₹{grandTotal.toFixed(2)}</span>
            </div>

            <button className="mt-5 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
              Checkout
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CartPage;
