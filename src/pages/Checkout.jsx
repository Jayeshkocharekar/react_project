import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Checkout() {

  const { cart } = useContext(CartContext);
  const navigate = useNavigate();

  const totalPrice = cart.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  const placeOrder = async () => {

  const token = localStorage.getItem("token");

  const res = await fetch("http://localhost:5000/api/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: token
    },
    body: JSON.stringify({
      items: cart,
      total: totalPrice
    })
  });

  const data = await res.json();

  alert("Order placed!");

};
useEffect(() => {

  const token = localStorage.getItem("token");

  fetch("http://localhost:5000/api/orders/my", {
    headers: { Authorization: token }
  })
    .then(res => res.json())
    .then(data => setOrders(data));

}, []);

  return (

    <div className="p-10">

      <h1 className="text-3xl font-bold mb-6">
        Checkout 🧾
      </h1>

      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (

        <div>

          {cart.map((item) => (
            <p key={item.id}>
              {item.name} × {item.quantity}
            </p>
          ))}

          <h2 className="mt-4 font-bold">
            Total: ₹{totalPrice}
          </h2>

          <button
            onClick={placeOrder}
            className="mt-4 bg-coffee text-white px-6 py-2 rounded"
          >
            Place Order
          </button>

        </div>

      )}

    </div>

  );
}

export default Checkout;