

import { Profile } from "../model/profile_model.js";
import { Nutrition } from "../model/nutrition_model.js";
import { DietPlan } from "../model/dietPlan_model.js";
import { WorkoutPlan } from "../model/workoutPlan_model.js";
import { generateAndSavePlans } from "../utils/planUtils.js";
import { asynchandler } from "../utils/Asynchandler.js";
import { Apierror } from "../utils/Apierror.js";
import { Apiresponse } from "../utils/Apiresponse.js";
import { getWeekStart } from "../utils/planUtils.js";

export const createProfile = asynchandler(async (req, res) => {
  const userId = req.user._id;

  let profile = await Profile.findOne({ user: userId });

  if (profile) {
    return res.status(200).json(
      new Apiresponse(200, { profile }, "Profile already exists")
    );
  }

  profile = await Profile.create({
    user: userId,
    ...req.body,
  });

  // 🔥 DO NOT BLOCK PROFILE CREATION
  try {
    await generateAndSavePlans(userId, profile);
  } catch (err) {
    console.error("Plan generation failed:", err.message);
  }

  return res.status(201).json(
    new Apiresponse(201, { profile }, "Profile created successfully")
  );
});


export const getProfile = asynchandler(async (req, res) => {
  const profile = await Profile.findOne({ user: req.user._id });
  const weekStart = getWeekStart();
  if (!profile) {
    return res.status(200).json(
      new Apiresponse(200, null, "Profile not created yet")
    );
  }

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
    new Apiresponse(200, { profile, nutrition, dietPlan, workoutPlan })
  );
});

export const updateProfile = asynchandler(async (req, res) => {
  const profile = await Profile.findOneAndUpdate(
    { user: req.user._id },
    req.body,
    { new: true }
  );

  if (!profile) throw new Apierror(404, "Profile not found");

  // regenerate only on update
  const plans = await generateAndSavePlans(req.user._id, profile);

  return res.status(200).json(
    new Apiresponse(200, { profile, ...plans }, "Profile updated")
  );
});
