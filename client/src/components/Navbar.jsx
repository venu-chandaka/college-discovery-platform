import { Link } from "react-router-dom";
import { useCompare } from "../context/useCompare";
import { useAuth } from "../context/AuthContext";
function Navbar() {
  const { compareItems } = useCompare();

  const { user, logout } = useAuth();

  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center flex-wrap">

      <Link
        to="/"
        className="text-2xl font-bold text-blue-600"
      >
        CollegeFinder
      </Link>
      <div className="flex gap-4 items-center flex justify-between items-center flex-wrap">

  {user ? (

    <>
      <span className="font-semibold">
        Hi, {user.name}
      </span>
      <Link
          to="/"
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
        >
          Home
        </Link>
        <Link
          to="/predictor"
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
        >
          College Predictor
        </Link>


        <Link
          to="/compare"
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
        >
          Compare ({compareItems.length})
        </Link>
      <Link
        to="/saved"
        className="bg-primary text-white px-4 py-2 rounded-lg"
      >
        Saved
      </Link>

      <button
        onClick={logout}
        className="bg-red-500 text-white px-4 py-2 rounded-lg"
      >
        Logout
      </button>
    </>

  ) : (

    <>
      <Link
        to="/login"
        className="bg-primary text-white px-4 py-2 rounded-lg"
      >
        Login
      </Link>

      <Link
        to="/signup"
        className="bg-accent text-white px-4 py-2 rounded-lg"
      >
        Signup
      </Link>
    </>

  )}

</div>

    </nav>
  );
}

export default Navbar;
