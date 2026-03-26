import { Link } from "react-router-dom";

function MenuCard({ item, addToCart }) {

  return (

    <div className="bg-white shadow-lg rounded-xl overflow-hidden hover:scale-105 transition">

      <Link to={`/menu/${item.id}`}>
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-40 object-cover"
        />
      </Link>

      <div className="p-4">

        <h3 className="text-xl font-semibold">
          {item.name}
        </h3>

        <p className="text-gray-500 mb-3">
          ₹{item.price}
        </p>

        <button
          onClick={() => addToCart(item)}
          className="bg-coffee text-white px-4 py-2 rounded hover:bg-[#5a3d2b]"
        >
          Add to Cart
        </button>

      </div>

    </div>

  );
}

export default MenuCard;