import mongoose from "mongoose";

const profileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",           
      required: true,
      unique: true          
    },

    age: {
      type: Number,
      required: true,
      min: 10,
      max: 100
    },

    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
      required: true
    },

    height_cm: {
      type: Number,
      required: true
    },

    weight_kg: {
      type: Number,
      required: true
    },

    goal: {
      type: String,
      enum: ["Lose", "Gain", "Maintain"],
      required: true
    },

    activityLevel: {
      type: String,
      enum: ["Sedentary", "Light", "Moderate", "Active", "VeryActive"],
      required: true
    },

    experienceLevel: {
      type: String,
      enum: ["Beginner", "Intermediate", "Advanced"],
      required: true
    },

    dietType: {
      type: String,
      enum: ["Veg", "NonVeg", "Vegan"],
      required: true
    },

    workoutFrequency: {
      type: Number,
      min: 1,
      max: 7,
      default: 4
    },

    equipment: [
      {
        type: String
      }
    ],

    injuries: [
      {
        type: String
      }
    ]
  },
  { timestamps: true }
);

export const Profile = mongoose.model("Profile", profileSchema);
