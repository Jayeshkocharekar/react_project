import { useState, useEffect } from "react";
import AdminSidebar from "../components/AdminSidebar";
import SalesChart from "../components/SalesChart";
import TopSelling from "../components/TopSelling";
import AdminOrders from "../components/AdminOrders";

function Admin() {

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [category, setCategory] = useState("");

  const [menu, setMenu] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {

    const savedMenu =
      JSON.parse(localStorage.getItem("menu")) || [];

    const savedOrders =
      JSON.parse(localStorage.getItem("orders")) || [];

    setMenu(savedMenu);
    setOrders(savedOrders);

  }, []);

  // Dashboard Statistics

  const totalOrders = orders.length;

  const totalRevenue = orders.reduce(
    (sum, order) => sum + order.total,
    0
  );

  const totalItemsSold = orders.reduce(
    (sum, order) =>
      sum +
      order.items.reduce(
        (itemSum, item) => itemSum + item.quantity,
        0
      ),
    0
  );

  const totalMenuItems = menu.length;

  // Add Menu Item

  const addItem = async () => {

  const token = localStorage.getItem("token");

  const res = await fetch("http://localhost:5000/api/menu", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: token
    },
    body: JSON.stringify({
      name,
      price,
      image,
      category
    })
  });

  const data = await res.json();

  setMenu([...menu, data]);
};

  // Delete Menu Item
const deleteItem = async (id) => {

  const token = localStorage.getItem("token");

  await fetch(`http://localhost:5000/api/menu/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: token
    }
  });

  setMenu(menu.filter(item => item._id !== id));
};

  return (

    <div className="flex">

      <AdminSidebar />

      <div className="flex-1 p-10">

        <h1 className="text-3xl font-bold mb-6">
          Admin Dashboard
        </h1>

        {/* Statistics Panel */}

        <div className="grid md:grid-cols-4 gap-6 mb-10">

          <div className="bg-white shadow-lg p-6 rounded-lg text-center">
            <h2 className="text-xl font-bold">Orders</h2>
            <p className="text-2xl mt-2">{totalOrders}</p>
          </div>

          <div className="bg-white shadow-lg p-6 rounded-lg text-center">
            <h2 className="text-xl font-bold">Items Sold</h2>
            <p className="text-2xl mt-2">{totalItemsSold}</p>
          </div>

          <div className="bg-white shadow-lg p-6 rounded-lg text-center">
            <h2 className="text-xl font-bold">Revenue</h2>
            <p className="text-2xl mt-2">₹{totalRevenue}</p>
          </div>

          <div className="bg-white shadow-lg p-6 rounded-lg text-center">
            <h2 className="text-xl font-bold">Menu Items</h2>
            <p className="text-2xl mt-2">{totalMenuItems}</p>
          </div>

        </div>

        {/* Analytics */}

        <SalesChart orders={orders} />

        <TopSelling orders={orders} />

        <AdminOrders />

        {/* Add Menu Form */}

        <h2 className="text-xl font-semibold mt-10 mb-4">
          Add Menu Item
        </h2>

        <div className="flex flex-col gap-4 mb-8">

          <input
            type="text"
            placeholder="Item Name"
            className="border p-3 rounded"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="number"
            placeholder="Price"
            className="border p-3 rounded"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />

          <input
            type="text"
            placeholder="Image URL"
            className="border p-3 rounded"
            value={image}
            onChange={(e) => setImage(e.target.value)}
          />

          <select
            className="border p-3 rounded"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">Select Category</option>
            <option value="Coffee">Coffee</option>
            <option value="Cold Drinks">Cold Drinks</option>
            <option value="Desserts">Desserts</option>
            <option value="Snacks">Snacks</option>
          </select>

          <button
            onClick={addItem}
            className="bg-coffee text-white py-3 rounded"
          >
            Add Menu Item
          </button>

        </div>

        {/* Menu List */}

        <h2 className="text-xl font-semibold mb-4">
          Current Menu
        </h2>

        {menu.map((item) => (

          <div
            key={item.id}
            className="border p-4 mb-3 rounded flex justify-between items-center"
          >

            <span>
              {item.name} ({item.category}) - ₹{item.price}
            </span>

            <button
              onClick={() => deleteItem(item.id)}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Delete
            </button>

          </div>

        ))}

      </div>

    </div>

  );

}

export default Admin;