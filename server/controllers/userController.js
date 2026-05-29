import User from "../models/User.js";

export const saveCollege = async (
  req,
  res
) => {

  try {

    const user = await User.findById(
      req.user._id
    );

    const collegeId = req.params.id;

    const alreadySaved =
      user.savedColleges.includes(collegeId);

    if (alreadySaved) {

      return res.status(400).json({
        message: "College already saved",
      });
    }

    user.savedColleges.push(collegeId);

    await user.save();

    res.json({
      message: "College saved successfully",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

export const getSavedColleges = async (
  req,
  res
) => {

  try {

    const user = await User.findById(
      req.user._id
    ).populate("savedColleges");

    res.json(user.savedColleges);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

export const removeSavedCollege = async (
  req,
  res
) => {

  try {

    const user = await User.findById(
      req.user._id
    );

    user.savedColleges =
      user.savedColleges.filter(

        (college) =>
          college.toString() !== req.params.id

      );

    await user.save();

    res.json({
      message: "College removed",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};