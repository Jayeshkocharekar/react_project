import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

function Cart() {
  const { cart, removeFromCart, increaseQty, decreaseQty } = useContext(CartContext);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Your Cart is Empty 🛒</h2>
        <p className="text-gray-600 mb-8 max-w-md">
          Looks like you haven't added any delicious coffee or snacks to your cart yet.
        </p>
        <Link to="/menu">
          <button className="bg-coffee text-white px-8 py-3 rounded-lg hover:bg-[#5a3d2b] transition-colors shadow-lg font-medium">
            Browse Menu
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10 max-w-4xl min-h-[70vh]">
      <h1 className="text-3xl font-bold text-gray-800 mb-8 border-b pb-4">Your Cart</h1>
      
      <div className="flex flex-col md:flex-row gap-8">
        {/* Cart Items List */}
        <div className="md:w-2/3 flex flex-col gap-6">
          {cart.map((item) => (
            <div key={item.id} className="flex flex-col sm:flex-row items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              
              <img 
                src={item.image} 
                alt={item.name} 
                className="w-full sm:w-24 h-24 object-cover rounded-lg"
              />
              
              <div className="flex-1 text-center sm:text-left">
                <h3 className="text-xl font-semibold text-gray-800">{item.name}</h3>
                <p className="text-gray-500">{item.category}</p>
              </div>

              <div className="flex items-center justify-center gap-3 bg-gray-50 p-2 rounded-lg mt-4 sm:mt-0">
                <button 
                  onClick={() => decreaseQty(item.id)}
                  className="w-8 h-8 flex items-center justify-center bg-white text-gray-600 rounded-md border shadow-sm hover:bg-gray-100 transition-colors"
                >
                  -
                </button>
                <span className="font-semibold w-6 text-center">{item.quantity}</span>
                <button 
                  onClick={() => increaseQty(item.id)}
                  className="w-8 h-8 flex items-center justify-center bg-white text-gray-600 rounded-md border shadow-sm hover:bg-gray-100 transition-colors"
                >
                  +
                </button>
              </div>

              <div className="text-center sm:text-right mt-4 sm:mt-0 sm:min-w-[80px]">
                <p className="font-bold text-lg text-gray-800">₹{item.price * item.quantity}</p>
                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 text-sm hover:text-red-700 mt-2 underline"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary Sidebar */}
        <div className="md:w-1/3">
          <div className="bg-gray-50 p-6 rounded-xl shadow-sm border border-gray-100 sticky top-24">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Order Summary</h2>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal ({cart.length} items)</span>
                <span>₹{total}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Delivery Fee</span>
                <span className="text-green-600">Free</span>
              </div>
              <div className="border-t pt-3 mt-3">
                <div className="flex justify-between font-bold text-lg text-gray-800">
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>
              </div>
            </div>

            <Link to="/checkout" className="block w-full">
              <button className="w-full bg-coffee text-white px-6 py-3 rounded-lg hover:bg-[#5a3d2b] transition-colors shadow-md font-medium text-lg flex items-center justify-center gap-2">
                Proceed to Checkout
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
