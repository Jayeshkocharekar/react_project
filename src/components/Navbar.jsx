import { Link } from "react-router-dom";
import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";

import { AuthContext } from "../context/AuthContext";

function Navbar() {

  const { cart } = useContext(CartContext);
  const [menuOpen, setMenuOpen] = useState(false);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const { user, logout } = useContext(AuthContext);

  return (

    <nav className="bg-coffee text-white px-6 py-4 sticky top-0 z-50">

      <div className="flex justify-between items-center">

        <h1 className="text-2xl font-bold">
          Cafe Shoppee ☕
        </h1>

        {/* Desktop Menu */}

        <div className="hidden md:flex gap-6">

          <Link to="/">Home</Link>
          <Link to="/menu">Menu</Link>
          <Link to="/orders">Orders</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          {user?.role === "admin" && (
  <Link to="/admin">Admin</Link>
)}
          {user ? (
  <button onClick={logout}>
    Logout
  </button>
) : (
  <Link to="/login">Login</Link>
)}
<Link to="/signup">Signup</Link>
          

          <Link to="/cart">
            Cart ({totalItems})
          </Link>

        </div>

        {/* Hamburger Button */}

        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
        

      </div>

      {/* Mobile Menu */}

     {/* Mobile Menu */}

{menuOpen && (

  <div className="flex flex-col gap-4 mt-4 md:hidden">

    <Link to="/">Home</Link>
    <Link to="/menu">Menu</Link>
    <Link to="/orders">Orders</Link>
    <Link to="/about">About</Link>
    <Link to="/contact">Contact</Link>

    {user?.role === "admin" && (
      <Link to="/admin">Admin</Link>
    )}

    <Link to="/cart">
      Cart ({totalItems})
    </Link>

    {user ? (
      <button onClick={logout}>
        Logout
      </button>
    ) : (
      <Link to="/login">Login</Link>
    )}

  </div>

)}   {/* ✅ THIS WAS MISSING */}

</nav>

);
}
export default Navbar;