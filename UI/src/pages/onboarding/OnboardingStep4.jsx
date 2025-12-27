// pages/onboarding/OnboardingStep4.jsx
export default function OnboardingStep4({ data, onChange, onSubmit, onBack, isLoading }) {
  const isValid = data.experienceLevel;

  const handleEquipmentChange = (equipment) => {
    const updated = data.equipment.includes(equipment)
      ? data.equipment.filter((e) => e !== equipment)
      : [...data.equipment, equipment];

    onChange("equipment", updated);
  };

  const handleInjuriesChange = (e) => {
    onChange("injuries", e.target.value.split(",").map(s => s.trim()).filter(Boolean));
  };

  return (
    <div>
      <h3 className="text-xl font-semibold text-gray-900 mb-6">
        What's your fitness background?
      </h3>

      <div className="space-y-4">

        {/* Experience Level */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Experience Level
          </label>

          <div className="space-y-2">
            {[
              { value: "beginner", label: "Beginner" },
              { value: "intermediate", label: "Intermediate" },
              { value: "advanced", label: "Advanced" },
            ].map((level) => (
              <button
                key={level.value}
                onClick={() => onChange("experienceLevel", level.value)}
                className={`w-full p-3 rounded-lg border-2 transition text-left font-medium ${
                  data.experienceLevel === level.value
                    ? "border-purple-600 bg-purple-50"
                    : "border-gray-300 hover:border-purple-300"
                }`}
              >
                {level.label}
              </button>
            ))}
          </div>
        </div>

        {/* Equipment */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Available Equipment (select all that apply)
          </label>

          <div className="grid grid-cols-2 gap-2">
            {[
              "Dumbbells",
              "Barbell",
              "Resistance Bands",
              "Treadmill",
              "Pull-up Bar",
              "Kettlebell",
            ].map((equipment) => (
              <button
                key={equipment}
                onClick={() => handleEquipmentChange(equipment)}
                className={`p-2 rounded-lg border-2 transition text-sm font-medium ${
                  data.equipment.includes(equipment)
                    ? "border-purple-600 bg-purple-50"
                    : "border-gray-300 hover:border-purple-300"
                }`}
              >
                {equipment}
              </button>
            ))}
          </div>
        </div>

        {/* Injuries */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Any injuries or constraints?
          </label>

          <textarea
            value={data.injuries.join(", ")}
            onChange={handleInjuriesChange}
            placeholder="e.g., Lower back pain, Knee injury"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
            rows={3}
          />
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between mt-8">
        <button
          onClick={onBack}
          disabled={isLoading}
          className="px-6 py-2 bg-gray-300 text-gray-900 rounded-lg font-medium hover:bg-gray-400 disabled:bg-gray-200 transition"
        >
          Back
        </button>

        <button
          onClick={onSubmit}
          disabled={!isValid || isLoading}
          className="px-6 py-2 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 disabled:bg-gray-400 transition flex items-center gap-2"
        >
          {isLoading ? (
            <>
              <span className="animate-spin">⏳</span>
              Creating Plans...
            </>
          ) : (
            "Complete Setup"
          )}
        </button>
      </div>
    </div>
  );
}