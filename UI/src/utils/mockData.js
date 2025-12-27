import { } from "../types"; // You can delete this if unused

export function generateMockWorkoutPlan() {
  const exercises = [
    { id: "1", name: "Bench Press", sets: 4, reps: 8, rest: 90 },
    { id: "2", name: "Squats", sets: 4, reps: 10, rest: 90 },
    { id: "3", name: "Deadlifts", sets: 3, reps: 5, rest: 120 },
    { id: "4", name: "Lat Pulldowns", sets: 3, reps: 10, rest: 60 },
  ];

  const schedule = [
    { day: "Monday", exercises: exercises.slice(0, 2), duration: 60, type: "Upper Body" },
    { day: "Tuesday", exercises: exercises.slice(2, 4), duration: 60, type: "Lower Body" },
    { day: "Wednesday", exercises: exercises.slice(0, 3), duration: 45, type: "Cardio & Core" },
    { day: "Thursday", exercises: exercises.slice(1, 3), duration: 60, type: "Full Body" },
    { day: "Friday", exercises: exercises.slice(2, 4), duration: 60, type: "Strength" },
    { day: "Saturday", exercises: exercises.slice(0, 2), duration: 45, type: "Flexibility" },
    { day: "Sunday", exercises: [], duration: 0, type: "Rest Day" },
  ];

  return {
    id: "plan-1",
    name: "Full Body Strength",
    duration: 12,
    schedule,
    createdAt: new Date(),
  };
}

export function generateMockDietPlan() {
  const meals = {
    breakfast: [
      { id: "1", name: "Oatmeal with Berries", calories: 350, protein: 12, carbs: 55, fats: 8 },
      { id: "2", name: "Eggs & Toast", calories: 400, protein: 18, carbs: 35, fats: 15 },
    ],
    lunch: [
      { id: "3", name: "Grilled Chicken & Rice", calories: 600, protein: 40, carbs: 70, fats: 10 },
      { id: "4", name: "Salmon & Vegetables", calories: 550, protein: 35, carbs: 45, fats: 18 },
    ],
    snacks: [
      { id: "5", name: "Protein Bar", calories: 200, protein: 20, carbs: 22, fats: 6 },
      { id: "6", name: "Almonds", calories: 160, protein: 6, carbs: 6, fats: 14 },
    ],
    dinner: [
      { id: "7", name: "Lean Beef & Potatoes", calories: 650, protein: 45, carbs: 65, fats: 15 },
      { id: "8", name: "Chicken Breast & Quinoa", calories: 580, protein: 42, carbs: 55, fats: 12 },
    ],
  };

  return {
    id: "diet-1",
    name: "Balanced Nutrition",
    dietPreference: "nonveg",
    targetCalories: 2200,
    schedule: {
      Monday: { breakfast: meals.breakfast, lunch: meals.lunch, snacks: meals.snacks, dinner: meals.dinner },
      Tuesday: { breakfast: meals.breakfast, lunch: meals.lunch, snacks: meals.snacks, dinner: meals.dinner },
      Wednesday: { breakfast: meals.breakfast, lunch: meals.lunch, snacks: meals.snacks, dinner: meals.dinner },
      Thursday: { breakfast: meals.breakfast, lunch: meals.lunch, snacks: meals.snacks, dinner: meals.dinner },
      Friday: { breakfast: meals.breakfast, lunch: meals.lunch, snacks: meals.snacks, dinner: meals.dinner },
      Saturday: { breakfast: meals.breakfast, lunch: meals.lunch, snacks: meals.snacks, dinner: meals.dinner },
      Sunday: { breakfast: meals.breakfast, lunch: meals.lunch, snacks: meals.snacks, dinner: meals.dinner },
    },
    createdAt: new Date(),
  };
}

export async function generateInitialPlans() {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return {
    workoutPlan: generateMockWorkoutPlan(),
    dietPlan: generateMockDietPlan(),
  };
}
