import { useParams } from "react-router-dom";
import menu from "../data/menudata";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function MenuDetails() {

  const { id } = useParams();
  const { addToCart } = useContext(CartContext);

  const item = menu.find((food) => food.id === Number(id));

  if (!item) {
    return <h2>Item not found</h2>;
  }

  return (
    <div>

      <h1>{item.name}</h1>

      <img
        src={item.image}
        alt={item.name}
        style={{ width: "300px" }}
      />

      <p>Price: ₹{item.price}</p>

      <button onClick={() => addToCart(item)}>
        Add to Cart
      </button>

    </div>
  );
}

export default MenuDetails;