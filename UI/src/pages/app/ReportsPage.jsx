// pages/app/ReportsPage.jsx
import { useState } from "react";

export default function ReportsPage() {
  const [dateRange, setDateRange] = useState("week");

  // Mock data for reports
  const workoutData = [
    { day: "Mon", adherence: 100 },
    { day: "Tue", adherence: 100 },
    { day: "Wed", adherence: 80 },
    { day: "Thu", adherence: 100 },
    { day: "Fri", adherence: 60 },
    { day: "Sat", adherence: 100 },
    { day: "Sun", adherence: 0 },
  ];

  const calorieData = [
    { day: "Mon", actual: 2100, target: 2200 },
    { day: "Tue", actual: 2050, target: 2200 },
    { day: "Wed", actual: 2300, target: 2200 },
    { day: "Thu", actual: 2150, target: 2200 },
    { day: "Fri", actual: 1900, target: 2200 },
    { day: "Sat", actual: 2200, target: 2200 },
    { day: "Sun", actual: 1800, target: 2200 },
  ];

  const weightData = [
    { week: "Week 1", weight: 75.5 },
    { week: "Week 2", weight: 75.0 },
    { week: "Week 3", weight: 74.8 },
    { week: "Week 4", weight: 74.2 },
  ];

  const avgWorkoutAdherence = Math.round(
    workoutData.reduce((sum, day) => sum + day.adherence, 0) / workoutData.length
  );

  const avgCalories = Math.round(
    calorieData.reduce((sum, day) => sum + day.actual, 0) / calorieData.length
  );

  const totalWorkouts = workoutData.filter((day) => day.adherence > 0).length;

  const maxCalorie = Math.max(...calorieData.map((d) => d.actual));
  const maxHeight = 200;

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Progress Reports</h1>

        {/* Date Range Selector */}
        <div className="flex gap-2">
          {["week", "month", "year"].map((range) => (
            <button
              key={range}
              onClick={() => setDateRange(range)}
              className={`px-4 py-2 rounded-lg font-medium transition capitalize ${
                dateRange === range
                  ? "bg-purple-600 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              This {range}
            </button>
          ))}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <p className="text-sm text-gray-600 mb-1">Workout Adherence</p>
          <div className="text-3xl font-bold text-purple-600">
            {avgWorkoutAdherence}%
          </div>
          <p className="text-xs text-gray-500 mt-2">
            {totalWorkouts} / {workoutData.length} days completed
          </p>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <p className="text-sm text-gray-600 mb-1">Avg Calories</p>
          <div className="text-3xl font-bold text-blue-600">{avgCalories}</div>
          <p className="text-xs text-gray-500 mt-2">Target: 2200 kcal</p>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <p className="text-sm text-gray-600 mb-1">Weight Change</p>
          <div className="text-3xl font-bold text-green-600">-1.3 kg</div>
          <p className="text-xs text-gray-500 mt-2">From week 1</p>
        </div>
      </div>

      {/* Workout Adherence Chart */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Workout Adherence</h2>
        <div className="flex items-end justify-between h-64 gap-2 mb-4">
          {workoutData.map((day) => {
            const height = (day.adherence / 100) * 200;
            return (
              <div key={day.day} className="flex-1 flex flex-col items-center">
                <div
                  className={`w-full rounded-t-lg transition mb-2 ${
                    day.adherence === 100
                      ? "bg-green-500"
                      : day.adherence === 0
                      ? "bg-gray-300"
                      : "bg-yellow-500"
                  }`}
                  style={{ height: `${height}px` }}
                />
                <span className="text-xs font-medium text-gray-600">
                  {day.day}
                </span>
              </div>
            );
          })}
        </div>
        <p className="text-xs text-gray-600 text-center">
          Green = Completed, Yellow = Partial, Gray = Missed
        </p>
      </div>

      {/* Calorie vs Target Chart */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Calories vs Target</h2>

        <div className="space-y-4">
          {calorieData.map((day) => {
            const actualPercent = (day.actual / 2200) * 100;
            return (
              <div key={day.day}>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium text-gray-900">
                    {day.day}
                  </span>
                  <div className="flex gap-2">
                    <span className="text-sm text-blue-600 font-semibold">
                      {day.actual}
                    </span>
                    <span className="text-sm text-gray-500">/</span>
                    <span className="text-sm text-gray-600">{day.target}</span>
                  </div>
                </div>

                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div
                    className={`h-3 rounded-full ${
                      day.actual <= day.target ? "bg-blue-600" : "bg-orange-600"
                    }`}
                    style={{ width: `${Math.min(actualPercent, 100)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Weight Trend */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Weight Trend</h2>

        <div className="flex items-end justify-between h-48 gap-3 mb-4">
          {weightData.map((data) => {
            const minWeight = Math.min(...weightData.map((d) => d.weight));
            const maxWeight = Math.max(...weightData.map((d) => d.weight));
            const range = maxWeight - minWeight;
            const height = ((data.weight - minWeight) / range) * 180 + 20;

            return (
              <div key={data.week} className="flex-1 flex flex-col items-center">
                <div
                  className="w-full bg-gradient-to-t from-purple-600 to-purple-400 rounded-t-lg transition"
                  style={{ height: `${height}px` }}
                />
                <div className="mt-3 text-center">
                  <p className="text-xs font-medium text-gray-600">{data.week}</p>
                  <p className="text-sm font-semibold text-gray-900">
                    {data.weight} kg
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Summary */}
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-6 border border-purple-200">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Summary</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div>
            <h3 className="font-semibold text-gray-900 mb-3">This Week</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex justify-between">
                <span>Total Workouts</span>
                <span className="font-semibold">{totalWorkouts}</span>
              </li>
              <li className="flex justify-between">
                <span>Avg Workout Duration</span>
                <span className="font-semibold">48 min</span>
              </li>
              <li className="flex justify-between">
                <span>Total Calories Burned</span>
                <span className="font-semibold">2,340 kcal</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Diet Summary</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex justify-between">
                <span>Days On Target</span>
                <span className="font-semibold">5/7</span>
              </li>
              <li className="flex justify-between">
                <span>Avg Protein Intake</span>
                <span className="font-semibold">130g</span>
              </li>
              <li className="flex justify-between">
                <span>Calorie Accuracy</span>
                <span className="font-semibold">94%</span>
              </li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
}