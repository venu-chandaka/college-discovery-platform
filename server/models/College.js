import mongoose from "mongoose";

const collegeSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true,
  },

  location: {
    type: String,
    required: true,
  },

  fees: {
    type: Number,
    required: true,
  },

  rating: {
    type: Number,
    required: true,
  },

  placements: {
    type: String,
  },

  overview: {
    type: String,
  },

  courses: {
    type: [String],
  },

  image: {
    type: String,
  },

}, {
  timestamps: true,
});

const College = mongoose.model(
  "College",
  collegeSchema
);

export default College;