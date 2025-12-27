import mongoose from "mongoose";

const nutritionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    calories: {
      type: Number,
      required: true,
    },

    protein_g: {
      type: Number,
      required: true,
    },

    carbs_g: {
      type: Number,
      required: true,
    },

    fats_g: {
      type: Number,
      required: true,
    },

    weekStart: {
      type: Date,
      required: true,
    },
  },
  { timestamps: true }
);

export const Nutrition = mongoose.model("Nutrition", nutritionSchema);
