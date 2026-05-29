import axios from "axios";

const API =
  "https://college-discovery-platform-7n7f.onrender.com/api/users";

export const saveCollegeAPI = async (
  id,
  token
) => {

  const response = await axios.post(

    `${API}/save/${id}`,

    {},

    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }

  );

  return response.data;
};

export const getSavedCollegesAPI =
  async (token) => {

    const response = await axios.get(

      `${API}/saved`,

      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }

    );

    return response.data;
};

export const removeSavedCollegeAPI =
  async (id, token) => {

    const response = await axios.delete(

      `${API}/saved/${id}`,

      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }

    );

    return response.data;
};