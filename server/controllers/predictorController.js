import College from "../models/College.js";

export const predictColleges = async (req, res) => {

  try {

    const { exam, rank } = req.body;

    let query = {};

    if (rank <= 5000) {

      query.rating = { $gte: 4.5 };

    } else if (rank <= 20000) {

      query.rating = { $gte: 4.2 };

    } else {

      query.rating = { $gte: 3.8 };

    }

    const colleges = await College.find(query).limit(10);

    res.json({
      success: true,
      exam,
      rank,
      colleges,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};