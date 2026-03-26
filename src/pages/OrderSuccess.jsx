import { Link } from "react-router-dom";

function OrderSuccess() {
  return (

    <div className="h-[80vh] flex flex-col justify-center items-center text-center">

      <h1 className="text-4xl font-bold text-green-600 mb-4">
        🎉 Order Placed Successfully!
      </h1>

      <p className="text-lg mb-6">
        Your coffee will arrive in about 20 minutes ☕
      </p>

      <Link to="/">
        <button className="bg-coffee text-white px-6 py-3 rounded hover:bg-[#5a3d2b]">
          Back to Home
        </button>
      </Link>

    </div>

  );
}

export default OrderSuccess;