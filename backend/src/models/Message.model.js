const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema(
  {
    senderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      require: true,
    },
    receiverId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      require: true,
    },

    text: {
      type: String,
    },
    image: {
      type: String, // Url is stored ex-> /image.kit/cow/two/dd
    },
    video: {
      type: String,
    },
  },
  { timestamps: true },
); // CreatedAt updatedAt

const Message = mongoose.model("Message", messageSchema);
exports.Message;

// export default Message;
// module.exports = mongoose.model("Event", eventSchema);
