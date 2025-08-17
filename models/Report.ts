import mongoose from "mongoose";

// User schema
const reportSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    title: { type: String, required: true },
    details: { type: String, required: true },
  },
  {
    timestamps: true,
  }
);

export const Report = mongoose.model("Report", reportSchema);
