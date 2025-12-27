import { Nutrition } from "../model/nutrition_model.js";
import { DietPlan } from "../model/dietPlan_model.js";
import { WorkoutPlan } from "../model/workoutPlan_model.js";
import { getWeekStart } from "../utils/planUtils.js";
import { asynchandler } from "../utils/Asynchandler.js";
import { Apiresponse } from "../utils/Apiresponse.js";

export const getCurrentPlans = asynchandler(async (req, res) => {
  const weekStart = getWeekStart();

  const nutrition = await Nutrition.findOne({
    user: req.user._id,
    weekStart,
  });

  const dietPlan = await DietPlan.findOne({
    user: req.user._id,
    weekStart,
  });

  const workoutPlan = await WorkoutPlan.findOne({
    user: req.user._id,
    weekStart,
  });

  return res.status(200).json(
    new Apiresponse(200, { nutrition, dietPlan, workoutPlan })
  );
});
