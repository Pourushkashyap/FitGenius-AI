import random

def build_weekly_diet(df, calories, diet_type=None):
    DAYS = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]

    meal_split = {
        "breakfast": 0.25,
        "lunch": 0.35,
        "snacks": 0.15,
        "dinner": 0.25
    }

    df = df.copy()
    df["meal"] = df["meal"].str.strip().str.lower()

    plan = {}
    used_foods = set()  # 🔥 rotation memory

    for day in DAYS:
        day_meals = []

        for meal, ratio in meal_split.items():
            meal_df = df[df["meal"] == meal]

            if meal_df.empty:
                continue

            target_cal = calories * ratio

            # 🔥 remove already used foods (rotation)
            meal_df = meal_df[~meal_df["food_item"].isin(used_foods)]
            if meal_df.empty:
                meal_df = df[df["meal"] == meal]  # reset if exhausted

            # pick closest calorie food
            meal_df = meal_df.assign(
                diff=(meal_df["calories"] - target_cal).abs()
            )

            item = meal_df.sort_values("diff").iloc[0]

            used_foods.add(item["food_item"])

            day_meals.append({
                "meal": meal,
                "food_item": item["food_item"],
                "calories": int(item["calories"]),
                "protein": int(item["protein"]),
                "carbs": int(item["carbs"]),
                "fats": int(item["fats"]),
            })

        plan[day] = day_meals

    return plan
