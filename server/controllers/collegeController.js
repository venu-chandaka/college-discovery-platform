import College from "../models/College.js";

export const getColleges = async (req, res) => {

  try {

    const search = req.query.search || "";
    const location = req.query.location || "";

    const page = Number(req.query.page) || 1;
    const limit = 6;

    const query = {

      name: {
        $regex: search,
        $options: "i",
      },

    };

    if (location) {
      query.location = location;
    }

    const colleges = await College.find(query)
      .skip((page - 1) * limit)
      .limit(limit);

    const total = await College.countDocuments(query);

    res.json({
      success: true,
      total,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      colleges,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

export const getCollegeById = async (req, res) => {

  try {

    const college = await College.findById(
      req.params.id
    );

    if (!college) {

      return res.status(404).json({
        success: false,
        message: "College not found",
      });

    }

    res.json({
      success: true,
      college,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};