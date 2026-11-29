import mongoose from "mongoose";

const todoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      unique: true,
      minLength: [5, "Title should have at least 5 characters."],
      maxLength: [40, "Title should not have more than 40 characters."],
    },

    description: {
      type: String,
      required: true,
      minLength: [10, "Description should have at least 10 characters."],
      maxLength: [100, "Title should not have more than 100 characters."],
    },
  },
  { timestamps: true },
);

export const Todo = mongoose.model("Todo", todoSchema);
