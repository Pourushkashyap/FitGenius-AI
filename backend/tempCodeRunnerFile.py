import os
import pandas as pd
from flask import Flask, request, jsonify
from flask_cors import CORS

from calories import calculate_calories, calculate_macros
from workout_engine import decide_split, build_weekly_workout
from diet_engine import build_weekly_diet

app = Flask(__name__)
CORS(app)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

workout_df = pd.read_csv(os.path.join(BASE_DIR, "Model", "workout_schedule.csv"))
diet_df = pd.read_csv(os.path.join(BASE_DIR, "Model", "diet_schedule.csv"))

print(workout_df["workout_type"].unique())



@app.route("/predict", methods=["POST"])
def predict():
    data = request.json
    print("📥 Incoming data:", data)  # DEBUG

    calories = calculate_calories(
        data["age"],
        data["gender"],
        data["height_cm"],
        data["weight_kg"],
        data["activity_level"],
        data["goal"]
    )

    protein, carbs, fats = calculate_macros(calories, data["weight_kg"])

    split = decide_split(data["experienceLevel"])

    # ✅ YAHI MAIN FIX HAI
    workout_days = data.get("workoutFrequency", 4)

    workout_plan = build_weekly_workout(
        workout_df,
        split,
        workout_days
    )

    diet_plan = build_weekly_diet(
        diet_df,
        calories,
        data["diet_type"]
    )

    return jsonify({
        "nutrition": {
            "calories": calories,
            "protein_g": protein,
            "carbs_g": carbs,
            "fats_g": fats
        },
        "workoutPlan": workout_plan,
        "dietPlan": diet_plan
    })


if __name__ == "__main__":
    app.run(debug=True)
