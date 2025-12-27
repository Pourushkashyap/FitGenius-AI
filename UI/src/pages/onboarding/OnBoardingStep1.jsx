// pages/onboarding/OnboardingStep1.jsx
export default function OnboardingStep1({ data, onChange, onNext }) {
  const isValid =
    data.age &&
    data.gender &&
    data.height &&
    data.weight &&
    data.primaryGoal;

  return (
    <div>
      <h3 className="text-xl font-semibold text-gray-900 mb-6">
        Let's start with your basics
      </h3>

      <div className="space-y-4">
        
        {/* Age + Gender */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Age
            </label>
            <input
              type="number"
              value={data.age ?? ""}
              onChange={(e) => onChange("age", Number(e.target.value))}
              min="15"
              max="100"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Gender
            </label>
            <select
              value={data.gender ?? ""}
              onChange={(e) => onChange("gender", e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>

        {/* Height + Weight */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Height (cm)
            </label>
            <input
              type="number"
              value={data.height ?? ""}
              onChange={(e) => onChange("height", Number(e.target.value) || 0)}
              min="100"
              max="250"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Weight (kg)
            </label>
            <input
              type="number"
              value={data.weight ?? ""}
              onChange={(e) => onChange("weight", Number(e.target.value) || 0)}
              min="30"
              max="300"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
            />
          </div>
        </div>

        {/* Primary Goal */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            What's your primary goal?
          </label>

          <div className="space-y-2">
            {["lose", "gain", "maintain"].map((goal) => (
              <button
                key={goal}
                onClick={() => onChange("primaryGoal", goal)}
                className={`w-full p-3 rounded-lg border-2 transition text-left capitalize font-medium ${
                  data.primaryGoal === goal
                    ? "border-purple-600 bg-purple-50"
                    : "border-gray-300 hover:border-purple-300"
                }`}
              >
                {goal === "lose"
                  ? "Lose Weight"
                  : goal === "gain"
                  ? "Gain Muscle"
                  : "Maintain Weight"}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Next Button */}
      <div className="flex justify-end mt-8">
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