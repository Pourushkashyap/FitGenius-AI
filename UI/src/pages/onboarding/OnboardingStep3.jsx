// pages/onboarding/OnboardingStep3.jsx
export default function OnboardingStep3({ data, onChange, onNext, onBack }) {
  const isValid = data.dietPreference;

  const handleAllergiesChange = (allergy) => {
    const updated = data.allergies.includes(allergy)
      ? data.allergies.filter((a) => a !== allergy)
      : [...data.allergies, allergy];

    onChange("allergies", updated);
  };

  return (
    <div>
      <h3 className="text-xl font-semibold text-gray-900 mb-6">
        Let's talk about your diet
      </h3>

      <div className="space-y-4">

        {/* Diet Preference */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Diet Preference
          </label>

          <div className="space-y-2">
            {[
              { value: "veg", label: "Vegetarian" },
              { value: "nonveg", label: "Non-Vegetarian" },
              { value: "vegan", label: "Vegan" },
            ].map((diet) => (
              <button
                key={diet.value}
                onClick={() => onChange("dietPreference", diet.value)}
                className={`w-full p-3 rounded-lg border-2 transition text-left font-medium ${
                  data.dietPreference === diet.value
                    ? "border-purple-600 bg-purple-50"
                    : "border-gray-300 hover:border-purple-300"
                }`}
              >
                {diet.label}
              </button>
            ))}
          </div>
        </div>

        {/* Allergies */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Allergies (select all that apply)
          </label>

          <div className="grid grid-cols-2 gap-2">
            {["Nuts", "Dairy", "Gluten", "Eggs", "Soy", "Shellfish"].map(
              (allergy) => (
                <button
                  key={allergy}
                  onClick={() => handleAllergiesChange(allergy)}
                  className={`p-2 rounded-lg border-2 transition text-sm font-medium ${
                    data.allergies.includes(allergy)
                      ? "border-purple-600 bg-purple-50"
                      : "border-gray-300 hover:border-purple-300"
                  }`}
                >
                  {allergy}
                </button>
              )
            )}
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