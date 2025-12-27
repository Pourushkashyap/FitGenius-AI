import mongoose from "mongoose";

const mealSchema = new mongoose.Schema({
  meal: String,
  food_item: String,
  calories: Number,
  protein: Number,
  carbs: Number,
  fats: Number,
});

const dietPlanSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    weekStart: {
      type: Date,
      required: true,
    },

    plan: {
      Monday: [mealSchema],
      Tuesday: [mealSchema],
      Wednesday: [mealSchema],
      Thursday: [mealSchema],
      Friday: [mealSchema],
      Saturday: [mealSchema],
      Sunday: [mealSchema],
    },
  },
  { timestamps: true }
);

export const DietPlan = mongoose.model("DietPlan", dietPlanSchema);
