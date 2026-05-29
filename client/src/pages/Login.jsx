import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import Navbar from "../components/Navbar";

import { loginUser } from "../services/authService";

import { useAuth } from "../context/AuthContext";

function Login() {

  const navigate = useNavigate();

  const { login } = useAuth();

  const [email, setEmail] = useState("");

  const [password, setPassword] =
    useState("");

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const data = await loginUser({
        email,
        password,
      });

      login(data);

      navigate("/");

    } catch (error) {

      alert("Invalid credentials");
    }
  };

  return (
    <div className="bg-background min-h-screen">

      <Navbar />

      <div className="flex justify-center items-center h-[80vh]">

        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md"
        >

          <h1 className="text-3xl font-bold mb-6">
            Login
          </h1>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            className="w-full border p-3 rounded-lg mb-4"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            className="w-full border p-3 rounded-lg mb-6"
          />

          <button
            className="bg-primary text-white w-full py-3 rounded-lg"
          >
            Login
          </button>

          <p className="mt-4 text-center">

            Don’t have account?

            <Link
              to="/signup"
              className="text-primary ml-2"
            >
              Signup
            </Link>

          </p>

        </form>

      </div>

    </div>
  );
}

export default Login;