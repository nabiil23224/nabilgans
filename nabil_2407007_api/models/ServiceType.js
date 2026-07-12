const mongoose = require("mongoose");

const schema = new mongoose.Schema(
  {
    code: String,
    name: String,
    description: String,
    current_version: {
      type: Number,
      default: 1,
    },
    is_deleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("ServiceType", schema);