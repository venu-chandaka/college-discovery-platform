import axios from "axios";

const API =
  "https://college-discovery-platform-7n7f.onrender.com/api/auth";

export const signupUser = async (
  userData
) => {

  const response = await axios.post(
    `${API}/signup`,
    userData
  );

  return response.data;
};

export const loginUser = async (
  userData
) => {

  const response = await axios.post(
    `${API}/login`,
    userData
  );

  return response.data;
};