import { getRecommendations } from "./recommender";

export async function regeneratePlan(profile, dispatch) {
  try {
    const payload = {
      user_id: 1,
      age: profile.age,
      bmi: Number((profile.weight / ((profile.height / 100) ** 2)).toFixed(1)),
      goal: profile.primaryGoal,
      experience: profile.experienceLevel,
      K: 1,
    };

    const result = await getRecommendations(payload);

    if (!result || result.length === 0) throw new Error("No AI response");

    const workoutPlan = result[0];

    const formattedPlan = {
      id: workoutPlan.plan_id || "custom",
      name: workoutPlan.name || "AI Workout Plan",
      duration: 4,
      createdAt: new Date(),
      schedule: workoutPlan.week_schedule.map((day, index) => ({
        id: index,
        day: day.day,
        type: day.type,
        duration: 45,
        exercises: day.exercises.map((ex, idx) => ({
          id: `${index}-${idx}`,
          name: ex[0],
          sets: ex[1],
          reps: ex[2],
          rest: 60,
        })),
      })),
    };

    // Update global state
    dispatch({
      type: "SET_PLANS",
      payload: { workoutPlan: formattedPlan, dietPlan: null },
    });

    // Save to LocalStorage
    localStorage.setItem(
      "fitgenius_user",
      JSON.stringify({ profile, workoutPlan: formattedPlan })
    );

    return true;
  } catch (error) {
    console.error("Regeneration failed:", error);
    return false;
  }
}
