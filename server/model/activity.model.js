const mongoose = require("mongoose");

const activitySchema = new mongoose.Schema(
  {
    taskId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Task",
      required: true,
    },

    action: {
      type: String,
      enum: ["created", "status_changed"],
      required: true,
    },

    oldStatus: String,
    newStatus: String,
  },
  { timestamps: true },
);

module.exports = mongoose.model("Activity", activitySchema);
