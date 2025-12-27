def calculate_calories(age, gender, height, weight, activity, goal):
    if gender == "Male":
        bmr = 10*weight + 6.25*height - 5*age + 5
    else:
        bmr = 10*weight + 6.25*height - 5*age - 161

    ACTIVITY = {
        "Sedentary": 1.2,
        "Light": 1.375,
        "Moderate": 1.55,
        "Active": 1.725,
        "VeryActive": 1.9
    }

    tdee = bmr * ACTIVITY.get(activity, 1.55)

    if goal == "Lose":
        tdee -= 400
    elif goal == "Gain":
        tdee += 350

    return int(max(1200, min(tdee, 4000)))


def calculate_macros(calories, weight):
    protein = int(weight * 2)               # grams
    fats = int((0.25 * calories) / 9)       # grams
    carbs = int((calories - (protein*4 + fats*9)) / 4)

    return protein, carbs, fats
