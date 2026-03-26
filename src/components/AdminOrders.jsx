import { useState, useEffect } from "react";

function AdminOrders() {

  const [orders, setOrders] = useState([]);

  useEffect(() => {

    const savedOrders =
      JSON.parse(localStorage.getItem("orders")) || [];

    setOrders(savedOrders);

  }, []);

  const markCompleted = (index) => {

    const updatedOrders = [...orders];

    updatedOrders[index].status = "Completed";

    setOrders(updatedOrders);

    localStorage.setItem(
      "orders",
      JSON.stringify(updatedOrders)
    );

  };

  const deleteOrder = (index) => {

    const updatedOrders = orders.filter(
      (_, i) => i !== index
    );

    setOrders(updatedOrders);

    localStorage.setItem(
      "orders",
      JSON.stringify(updatedOrders)
    );

  };

  return (

    <div className="bg-white shadow-lg p-6 rounded-lg mt-10">

      <h2 className="text-xl font-bold mb-4">
        Customer Orders
      </h2>

      {orders.length === 0 ? (
        <p>No orders yet</p>
      ) : (

        orders.map((order, index) => (

          <div
            key={index}
            className="border p-4 mb-4 rounded"
          >

            <p className="font-semibold mb-2">
              Order #{index + 1}
            </p>

            {order.items.map((item) => (

              <p key={item.id}>
                {item.name} × {item.quantity}
              </p>

            ))}

            <p className="mt-2 font-bold">
              Total: ₹{order.total}
            </p>

            <p className="mt-1">
              Status: {order.status || "Pending"}
            </p>

            <div className="flex gap-3 mt-3">

              <button
                onClick={() => markCompleted(index)}
                className="bg-green-500 text-white px-3 py-1 rounded"
              >
                Complete
              </button>

              <button
                onClick={() => deleteOrder(index)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Delete
              </button>

            </div>

          </div>

        ))

      )}

    </div>

  );
}

export default AdminOrders;