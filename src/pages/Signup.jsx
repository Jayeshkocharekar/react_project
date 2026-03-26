import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  
  const navigate = useNavigate();

 const handleSignup = async () => {

  try {
    const res = await fetch("http://localhost:5000/api/auth/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (res.ok) {
      alert("Signup successful!");
     navigate("/");
    } else {
      alert(data.msg); // shows "User exists" etc.
    }

  } catch (err) {
    console.error(err);
    alert("Server error");
  }

};

  return (

    <div className="p-10 flex justify-center">

      <div className="w-80 shadow-lg p-6 rounded-lg">

        <h1 className="text-2xl font-bold mb-4 text-center">
          Signup
        </h1>

        <input
          type="email"
          placeholder="Email"
          className="border p-3 rounded w-full mb-3"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="border p-3 rounded w-full mb-3"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleSignup}
          className="bg-coffee text-white w-full py-2 rounded"
        >
          Signup
        </button>

      </div>

    </div>

  );
}

export default Signup;