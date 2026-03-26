import { useEffect, useState } from "react";

function Orders() {

  const [orders, setOrders] = useState([]);

  useEffect(() => {

    const savedOrders =
      JSON.parse(localStorage.getItem("orders")) || [];

    setOrders(savedOrders);

  }, []);

  return (

    <div className="p-10">

      <h1 className="text-3xl font-bold mb-6">
        Your Orders 📦
      </h1>

      {orders.length === 0 ? (
        <p>No orders yet</p>
      ) : (

        orders.map((order, index) => (

          <div
            key={index}
            className="border p-4 mb-4 rounded"
          >

            <h2 className="font-semibold">
              Order #{index + 1}
            </h2>

            {order.items.map((item) => (
              <p key={item.id}>
                {item.name} × {item.quantity}
              </p>
            ))}

            <p className="mt-2 font-bold">
              Total: ₹{order.total}
            </p>

            <p>Status: {order.status}</p>

          </div>

        ))

      )}

    </div>

  );
}

export default Orders;