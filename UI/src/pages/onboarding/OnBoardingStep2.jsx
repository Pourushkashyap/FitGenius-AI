// pages/onboarding/OnboardingStep2.jsx
export default function OnboardingStep2({ data, onChange, onNext, onBack }) {
  const isValid = data.activityLevel && data.workoutFrequency;

  return (
    <div>
      <h3 className="text-xl font-semibold text-gray-900 mb-6">
        Tell us about your activity level
      </h3>

      <div className="space-y-4">

        {/* Activity Level */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Activity Level
          </label>

          <div className="space-y-2">
            {[
              { value: "sedentary", label: "Sedentary (little or no exercise)" },
              { value: "light", label: "Lightly Active (1-3 days/week)" },
              { value: "moderate", label: "Moderately Active (3-5 days/week)" },
              { value: "active", label: "Very Active (6-7 days/week)" },
              { value: "veryActive", label: "Extremely Active (physical job)" }, // Fixed value
            ].map((activity) => (
              <button
                key={activity.value}
                onClick={() => onChange("activityLevel", activity.value)}
                className={`w-full p-3 rounded-lg border-2 transition text-left font-medium ${
                  data.activityLevel === activity.value
                    ? "border-purple-600 bg-purple-50"
                    : "border-gray-300 hover:border-purple-300"
                }`}
              >
                {activity.label}
              </button>
            ))}
          </div>
        </div>

        {/* Workout Frequency */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            How many days per week can you workout?
          </label>

          <input
            type="range"
            min="1"
            max="7"
            value={data.workoutFrequency ?? 4}
            onChange={(e) =>
              onChange("workoutFrequency", Number.parseInt(e.target.value))
            }
            className="w-full"
          />

          <div className="text-center mt-2 text-lg font-semibold text-purple-600">
            {data.workoutFrequency} days per week
          </div>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between mt-8">
        <button
          onClick={onBack}
          className="px-6 py-2 bg-gray-300 text-gray-900 rounded-lg font-medium hover:bg-gray-400 transition"
        >
          Back
        </button>

        <button
          onClick={onNext}
          disabled={!isValid}
          className="px-6 py-2 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 disabled:bg-gray-400 transition"
        >
          Next
        </button>
      </div>
    </div>
  );
}