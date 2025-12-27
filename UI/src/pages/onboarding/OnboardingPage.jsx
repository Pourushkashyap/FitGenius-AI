import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../../hooks/useAppContext"; // FIXED: Import correct hook
import { createProfile } from "../../api/profile";
import { getCurrentPlans } from "../../api/plans";

// Steps (unchanged)
import OnboardingStep1 from "./OnboardingStep1";
import OnboardingStep2 from "./OnboardingStep2";
import OnboardingStep3 from "./OnboardingStep3";
import OnboardingStep4 from "./OnboardingStep4";

const TOTAL_STEPS = 4;

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { dispatch } = useAppContext(); // FIXED: Was useAppContext, but it's correct

  const [formData, setFormData] = useState({
    age: 25,
    gender: "male",
    height: 180,
    weight: 75,
    primaryGoal: "maintain",
    activityLevel: "moderate",
    workoutFrequency: 4,
    dietPreference: "nonveg",
    allergies: [],
    experienceLevel: "intermediate",
    equipment: [],
    injuries: [],
  });

  const handleNext = () => setCurrentStep((p) => Math.min(p + 1, TOTAL_STEPS));
  const handleBack = () => setCurrentStep((p) => Math.max(p - 1, 1));
  const handleFieldChange = (field, value) =>
    setFormData((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async () => {
    setLoading(true);

    try {
      const backendPayload = {
        age: formData.age,
        gender: formData.gender === "male" ? "Male" : formData.gender === "female" ? "Female" : "Other",
        height_cm: formData.height,
        weight_kg: formData.weight,
        goal:
          formData.primaryGoal === "lose"
            ? "Lose"
            : formData.primaryGoal === "gain"
            ? "Gain"
            : "Maintain",
        activityLevel:
          formData.activityLevel === "sedentary"
            ? "Sedentary"
            : formData.activityLevel === "light"
            ? "Light"
            : formData.activityLevel === "moderate"
            ? "Moderate"
            : formData.activityLevel === "active"
            ? "Active"
            : "VeryActive",
        experienceLevel:
          formData.experienceLevel === "beginner"
            ? "Beginner"
            : formData.experienceLevel === "intermediate"
            ? "Intermediate"
            : "Advanced",
        workoutFrequency: formData.workoutFrequency,
        dietType:
          formData.dietPreference === "veg"
            ? "Veg"
            : formData.dietPreference === "vegan"
            ? "Vegan"
            : "NonVeg",
        equipment: formData.equipment,
        injuries: formData.injuries,
      };

      // 1. Create profile
      const profileRes = await createProfile(backendPayload);

      // 2. Fetch plans
      const plansRes = await getCurrentPlans();

      // 3. Update context with BACKEND data (sets completed: true)
      dispatch({
        type: "SET_PROFILE",
        payload: profileRes.data.data.profile,
      });

      dispatch({
        type: "SET_PLANS",
        payload: plansRes.data.data,
      });

      // REMOVED: dispatch({ type: "COMPLETE_ONBOARDING" }); // Redundant; SET_PROFILE handles completed: true

      navigate("/app/dashboard", { replace: true });
    } catch (err) {
      console.error("Onboarding failed:", err);
      // Handle error (e.g., setError)
    } finally {
      setLoading(false);
    }
  };

  // Rest of component unchanged...
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-2xl">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            <h2 className="text-xl font-bold">
              Step {currentStep} of {TOTAL_STEPS}
            </h2>
            <span>{Math.round((currentStep / TOTAL_STEPS) * 100)}%</span>
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full">
            <div
              className="h-2 bg-purple-600 rounded-full transition-all"
              style={{ width: `${(currentStep / TOTAL_STEPS) * 100}%` }}
            />
          </div>
        </div>

        {/* Steps */}
        {currentStep === 1 && (
          <OnboardingStep1
            data={formData}
            onChange={handleFieldChange}
            onNext={handleNext}
          />
        )}
        {currentStep === 2 && (
          <OnboardingStep2
            data={formData}
            onChange={handleFieldChange}
            onNext={handleNext}
            onBack={handleBack}
          />
        )}
        {currentStep === 3 && (
          <OnboardingStep3
            data={formData}
            onChange={handleFieldChange}
            onNext={handleNext}
            onBack={handleBack}
          />
        )}
        {currentStep === 4 && (
          <OnboardingStep4
            data={formData}
            onChange={handleFieldChange}
            onSubmit={handleSubmit}
            onBack={handleBack}
            isLoading={loading}
          />
        )}
      </div>
    </div>
  );
}