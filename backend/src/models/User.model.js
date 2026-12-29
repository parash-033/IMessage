const mongoose = require("mongoose");
// import mongoose from "mongoose" -> type module

const userSchema = new mongoose.Schema(
  {
    clerkId: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    fullName: {
      type: String,
      required: true,
    },
    profilePic: {
      type: String,
      default: "",
    },
  },
  { timestamps: true },
);

// time take record of createdAt updatedAp

const User = mongoose.model("User", userSchema);
module.exports = User;
// export default User



