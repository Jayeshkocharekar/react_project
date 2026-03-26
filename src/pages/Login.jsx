import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  
 const handleLogin = async () => {

  try {
    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (res.ok && data.token) {

      // ✅ Save to localStorage
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      // ✅ UPDATE CONTEXT (THIS WAS MISSING)
      login(data.user);

      navigate("/");

    } else {
      alert(data.msg);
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
          Login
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
          onClick={handleLogin}
          className="bg-coffee text-white w-full py-2 rounded"
        >
          Login
        </button>
        <p className="text-sm mt-3 text-center">
  Don't have an account?{" "}
  <span
    onClick={() => navigate("/signup")}
    className="text-blue-500 cursor-pointer"
  >
    Signup
  </span>
</p>

      </div>

    </div>

  );
}

export default Login;