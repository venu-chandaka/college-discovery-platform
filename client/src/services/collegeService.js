import axios from "axios";

const API = "http://localhost:5000/api/colleges";

export const getColleges = async (
  search = "",
  location = "",
  page = 1
) => {

  const response = await axios.get(API, {
    params: {
      search,
      location,
      page,
    },
  });

  return response.data;
};

export const getCollegeById = async (id) => {

  const response = await axios.get(
    `${API}/${id}`
  );

  return response.data;
};