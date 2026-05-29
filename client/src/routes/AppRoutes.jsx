import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import CollegeDetails from "../pages/CollegeDetails";
import Compare from "../pages/Compare";
import Predictor from "../pages/Predictor";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import Saved from "../pages/Saved";
function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/college/:id" element={<CollegeDetails />} />
      <Route path="/compare" element={<Compare />} />
      <Route path="/predictor" element={<Predictor />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/saved" element={<Saved />} />
    </Routes>
  );
}

export default AppRoutes;