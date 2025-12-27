// pages/app/WorkoutPlanPage.jsx
import { useMemo } from "react";
import { usePlans } from "../../hooks/useAppContext";

export default function WorkoutPlanPage() {
  const { workoutPlan } = usePlans();

  // Backend uses .plan
  const schedule = useMemo(() => {
    if (!workoutPlan?.plan) return [];
    return Object.entries(workoutPlan.plan).map(([day, exercises]) => ({
      day,
      exercises,
      type: exercises[0]?.workout_type || "Workout",
    }));
  }, [workoutPlan]);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Workout Plan</h1>

      {schedule.map(({ day, exercises, type }) => (
        <div key={day} className="bg-white p-6 rounded shadow border">
          <h2 className="text-xl font-semibold mb-4">
            {day} — {type}
          </h2>

          {exercises.length > 0 ? (
            exercises.map((ex, i) => (
              <div key={i} className="border-b py-2">
                <p className="font-medium">{ex.exercise}</p>
                <p className="text-sm text-gray-600">
                  {ex.sets} sets × {ex.reps} | Rest {ex.rest_sec}s
                </p>
              </div>
            ))
          ) : (
            <p className="text-gray-500">Rest Day</p>
          )}
        </div>
      ))}
    </div>
  );
}