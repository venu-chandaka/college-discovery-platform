import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import Navbar from "../components/Navbar";

import { signupUser } from "../services/authService";

import { useAuth } from "../context/AuthContext";

function Signup() {

  const navigate = useNavigate();

  const { login } = useAuth();

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] =
    useState("");

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const data = await signupUser({
        name,
        email,
        password,
      });

      login(data);

      navigate("/");

    } catch (error) {

      alert("Signup failed");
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
            Signup
          </h1>

          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            className="w-full border p-3 rounded-lg mb-4"
          />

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
            Signup
          </button>

          <p className="mt-4 text-center">

            Already have account?

            <Link
              to="/login"
              className="text-primary ml-2"
            >
              Login
            </Link>

          </p>

        </form>

      </div>

    </div>
  );
}

export default Signup;