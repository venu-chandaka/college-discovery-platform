import axios from "axios";

const API = "https://college-discovery-platform-7n7f.onrender.com/api/predictor";

export const predictColleges = async (
  exam,
  rank
) => {

  const response = await axios.post(API, {
    exam,
    rank,
  });

  return response.data;
};