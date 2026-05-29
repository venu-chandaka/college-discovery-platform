import mongoose from "mongoose";

const userSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
  },

  password: {
    type: String,
    required: true,
  },

  savedColleges: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "College",
    },
  ],

}, {
  timestamps: true,
});

const User = mongoose.model("User", userSchema);

export default User;