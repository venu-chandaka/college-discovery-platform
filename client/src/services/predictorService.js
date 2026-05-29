import axios from "axios";

const API = "http://localhost:5000/api/predictor";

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