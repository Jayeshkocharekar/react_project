import { useState, useEffect, useContext } from "react";
import { CartContext } from "../context/CartContext";

function Menu() {

  const [menu, setMenu] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const savedMenu =
      JSON.parse(localStorage.getItem("menu")) || [];

    setMenu(savedMenu);

  }, []);
  useEffect(() => {

  fetch("http://localhost:5000/api/menu")
    .then(res => res.json())
    .then(data => setMenu(data));

}, []);

  return (

    <div className="p-10">

      <h1 className="text-4xl font-bold text-center mb-10">
        Our Menu
      </h1>

      {/* Category Filters */}

      <div className="flex gap-4 mb-6 flex-wrap">

        {["All", "Coffee", "Cold Drinks", "Desserts", "Snacks"]
          .map((cat) => (

          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded ${
              selectedCategory === cat
                ? "bg-coffee text-white"
                : "bg-gray-200"
            }`}
          >
            {cat}
          </button>

        ))}

      </div>

      {/* Menu Items */}

      {menu.length === 0 ? (

        <p className="text-center text-gray-500">
          No menu items yet. Add items from Admin panel.
        </p>

      ) : (

        <div className="grid md:grid-cols-3 gap-8">

          {menu
            .filter((item) =>
              selectedCategory === "All"
                ? true
                : item.category === selectedCategory
            )
            .map((item) => (

            <div
              key={item.id}
              className="shadow-lg rounded-xl overflow-hidden hover:scale-105 transition"
            >

              <img
                src={item.image}
                alt={item.name}
                className="h-56 w-full object-cover"
              />

              <div className="p-5">

                <h2 className="text-xl font-semibold">
                  {item.name}
                </h2>

                <p className="text-gray-500 text-sm">
                  {item.category}
                </p>

                <p className="text-gray-600 font-bold">
                  ₹{item.price}
                </p>

                <button
                  onClick={() => addToCart(item)}
                  className="mt-3 bg-coffee text-white px-4 py-2 rounded"
                >
                  Add to Cart
                </button>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>

  );
}

export default Menu;