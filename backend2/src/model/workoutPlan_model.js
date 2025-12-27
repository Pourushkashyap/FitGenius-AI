import mongoose from "mongoose";

const exerciseSchema = new mongoose.Schema({
  exercise: String,
  sets: Number,
  reps: String,
  rest_sec: Number,
  workout_type: String,
});

const workoutPlanSchema = new mongoose.Schema(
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
      Monday: [exerciseSchema],
      Tuesday: [exerciseSchema],
      Wednesday: [exerciseSchema],
      Thursday: [exerciseSchema],
      Friday: [exerciseSchema],
      Saturday: [exerciseSchema],
      Sunday: [exerciseSchema],
    },
  },
  { timestamps: true }
);

export const WorkoutPlan = mongoose.model("WorkoutPlan", workoutPlanSchema);
