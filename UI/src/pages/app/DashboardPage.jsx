import { usePlans } from "../../hooks/useAppContext";

export default function DashboardPage() {
  const { nutrition, workoutPlan, dietPlan } = usePlans();

  const workoutPlans = workoutPlan?.plans || {};
  const dietPlans = dietPlan?.plans || {};

  const today = new Date().toLocaleDateString("en-US", { weekday: "long" });

  const todaysWorkout = workoutPlans[today] || [];
  const todaysDiet = dietPlans[today] || [];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Dashboard</h1>

      <div className="grid grid-cols-4 gap-4">
        <Card title="Calories" value={`${nutrition?.calories ?? 0} kcal`} />
        <Card title="Protein" value={`${nutrition?.protein_g ?? 0} g`} />
        <Card title="Carbs" value={`${nutrition?.carbs_g ?? 0} g`} />
        <Card title="Fats" value={`${nutrition?.fats_g ?? 0} g`} />
      </div>

      <Section
        title="Today's Workout"
        items={todaysWorkout}
        render={(e) => `${e.exercise} — ${e.sets} × ${e.reps}`}
      />

      <Section
        title="Today's Diet"
        items={todaysDiet}
        render={(m) => `${m.meal}: ${m.food_item}`}
      />
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="bg-white p-4 rounded shadow border">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-xl font-bold text-purple-600">{value}</p>
    </div>
  );
}

function Section({ title, items, render }) {
  return (
    <div className="bg-white p-6 rounded shadow border">
      <h2 className="text-xl font-semibold mb-4">{title}</h2>
      {items.length > 0 ? (
        <ul className="space-y-2">
          {items.map((i, idx) => (
            <li key={idx}>{render(i)}</li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500">No plan today</p>
      )}
    </div>
  );
}
