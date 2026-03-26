import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

function AuthProvider({ children }) {

  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser =
      JSON.parse(localStorage.getItem("user"));

    if (savedUser) setUser(savedUser);
  }, []);

  // 🔐 LOGIN

  const login = (userData) => {
  setUser(userData);

    const users =
      JSON.parse(localStorage.getItem("users")) || [];

    const foundUser = users.find(
      (u) => u.email === email && u.password === password
    );

    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem("user", JSON.stringify(foundUser));
    } else {
      alert("Invalid credentials");
    }

  };

  // 📝 SIGNUP

  const signup = (email, password) => {

    const users =
      JSON.parse(localStorage.getItem("users")) || [];

    const exists = users.find((u) => u.email === email);

    if (exists) {
      alert("User already exists");
      return;
    }

    const newUser = {
      email,
      password,
      role: "user"
    };

    const updatedUsers = [...users, newUser];

    localStorage.setItem("users", JSON.stringify(updatedUsers));

    alert("Signup successful! Please login.");
  };

  // 🚪 LOGOUT  ✅ MUST BE ABOVE RETURN

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider
      value={{ user, login, signup, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;