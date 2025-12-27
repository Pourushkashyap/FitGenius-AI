
import { useState, useMemo } from "react";
import { usePlans } from "../../hooks/useAppContext";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default function DietPlanPage() {
  const { dietPlan, nutrition } = usePlans();

  // Backend uses .plan
  const plans = dietPlan?.plan || {};
  const [selectedDay, setSelectedDay] = useState("Monday");

  const meals = useMemo(() => {
    const dayMeals = plans[selectedDay] || [];
    return {
      Breakfast: dayMeals.filter(m => m.meal === "breakfast"),
      Lunch: dayMeals.filter(m => m.meal === "lunch"),
      Dinner: dayMeals.filter(m => m.meal === "dinner"),
      Snacks: dayMeals.filter(m => m.meal === "snacks"),
    };
  }, [plans, selectedDay]);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Diet Planner</h1>

      <div className="flex gap-2 flex-wrap">
        {DAYS.map(day => (
          <button
            key={day}
            onClick={() => setSelectedDay(day)}
            className={`px-4 py-2 rounded ${
              selectedDay === day
                ? "bg-purple-600 text-white"
                : "bg-gray-200"
            }`}
          >
            {day.slice(0,3)}
          </button>
        ))}
      </div>

      <div className="bg-white p-4 rounded shadow border">
        <p className="font-semibold">Target Calories</p>
        <p className="text-2xl text-purple-600">
          {nutrition?.calories ?? 0} kcal
        </p>
      </div>

      {Object.entries(meals).map(([meal, items]) => (
        <div key={meal} className="bg-white p-4 rounded shadow border">
          <h2 className="text-lg font-semibold mb-2">{meal}</h2>

          {items.length > 0 ? (
            <ul className="space-y-1">
              {items.map((food, i) => (
                <li key={i}>
                  {food.food_item} ({food.calories} kcal)
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500">No items</p>
          )}
        </div>
      ))}
    </div>
  );
}