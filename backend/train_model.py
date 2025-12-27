import os
import pandas as pd
import pickle

from sklearn.preprocessing import LabelEncoder
from sklearn.ensemble import RandomForestRegressor

# =====================================================
# BASE DIRECTORY (this file is inside backend/)
# =====================================================
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# =====================================================
# LOAD DATASETS (SAFE PATHS)
# =====================================================
users = pd.read_csv(
    os.path.join(BASE_DIR, "Model", "user_profile.csv")
)

nutrition = pd.read_csv(
    os.path.join(BASE_DIR, "Model", "daily_nutrition_targets.csv")
)

# =====================================================
# MERGE DATA
# =====================================================
df = users.merge(nutrition, on="user_id")

# =====================================================
# ENCODE CATEGORICAL COLUMNS
# =====================================================
encoders = {}
categorical_cols = [
    "gender",
    "goal",
    "activity_level",
    "workout_place",
    "diet_type",
    "medical_condition"
]

for col in categorical_cols:
    le = LabelEncoder()
    df[col] = le.fit_transform(df[col])
    encoders[col] = le

# =====================================================
# FEATURES & TARGETS
# =====================================================
X = df.drop(
    [
        "user_id",
        "calories_target",
        "protein_g",
        "carbs_g",
        "fats_g",
        "diet_category"
    ],
    axis=1
)

y = df[
    [
        "calories_target",
        "protein_g",
        "carbs_g",
        "fats_g"
    ]
]

# =====================================================
# TRAIN MODEL
# =====================================================
model = RandomForestRegressor(
    n_estimators=200,
    random_state=42,
    n_jobs=-1
)

model.fit(X, y)

# =====================================================
# SAVE MODEL & ENCODERS (SAFE PATHS)
# =====================================================
pickle.dump(
    model,
    open(os.path.join(BASE_DIR, "model.pkl"), "wb")
)

pickle.dump(
    encoders,
    open(os.path.join(BASE_DIR, "encoders.pkl"), "wb")
)

print("✅ Model trained and saved successfully")
