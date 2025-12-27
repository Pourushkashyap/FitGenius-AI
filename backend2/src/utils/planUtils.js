import { Nutrition } from "../model/nutrition_model.js";
import { DietPlan } from "../model/dietPlan_model.js";
import { WorkoutPlan } from "../model/workoutPlan_model.js";
import { callAIPlanner } from "./aiClient.js";

export const getWeekStart = () => {
  const d = new Date();
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  d.setDate(diff);
  d.setHours(0, 0, 0, 0);
  return d;
};

export const generateAndSavePlans = async (userId, profile) => {
  const weekStart = getWeekStart();

  // 🔒 prevent duplicate regeneration
  const existing = await Nutrition.findOne({ user: userId, weekStart });
  if (existing) {
    return {
      nutrition: existing,
      dietPlan: await DietPlan.findOne({ user: userId, weekStart }),
      workoutPlan: await WorkoutPlan.findOne({ user: userId, weekStart }),
    };
  }

  const aiData = await callAIPlanner({
    age: profile.age,
    gender: profile.gender,
    height_cm: profile.height_cm,
    weight_kg: profile.weight_kg,
    goal: profile.goal,
    activityLevel: profile.activityLevel,
    experienceLevel: profile.experienceLevel,
    dietType: profile.dietType,
    workoutFrequency: profile.workoutFrequency,
  });

  const nutrition = await Nutrition.create({
    user: userId,
    weekStart,
    ...aiData.nutrition,
  });

  const dietPlan = await DietPlan.create({
    user: userId,
    weekStart,
    plan: aiData.dietPlan,
  });

  const workoutPlan = await WorkoutPlan.create({
    user: userId,
    weekStart,
    plan: aiData.workoutPlan,
  });

  return { nutrition, dietPlan, workoutPlan };
};
