def decide_split(experience):
    if experience == "Beginner":
        return ["Push", "Pull", "Legs"]
    elif experience == "Intermediate":
        return ["Push", "Pull"]
    else:
        return ["Push", "Pull", "Legs"]



import random

def build_weekly_workout(df, splits, workout_days):
    DAYS = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]

    plan = {}
    exercises_per_day = 5

    split_index = 0

    for i, day in enumerate(DAYS):
        if i < workout_days:
            current_split = splits[split_index % len(splits)]

            # 🔥 Filter split
            split_df = df[df["workout_type"] == current_split]

            if split_df.empty:
                plan[day] = []
                continue

            # 🔥 GROUP BY EXERCISE NAME (THIS IS THE FIX)
            grouped = split_df.groupby("exercise")

            unique_exercises = list(grouped.groups.keys())
            random.shuffle(unique_exercises)

            selected = unique_exercises[:exercises_per_day]

            day_exercises = []
            for ex in selected:
                row = grouped.get_group(ex).sample(1).iloc[0]
                day_exercises.append(row.to_dict())

            plan[day] = day_exercises
            split_index += 1
        else:
            plan[day] = []  # Rest day

    return plan
