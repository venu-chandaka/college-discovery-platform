import axios from "axios";

const API = "https://college-discovery-platform-7n7f.onrender.com/api/colleges";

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