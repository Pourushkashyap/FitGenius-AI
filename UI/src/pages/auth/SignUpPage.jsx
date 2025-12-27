
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAppContext";
import { signupUser, getMe } from "../../api/auth"; // Import unchanged

export default function SignUpPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { dispatch } = useAuth();

  const validateInputs = () => {
    if (!name.trim()) return "Name is required";
    if (!email.includes("@") || !email.includes(".")) return "Enter a valid email";
    if (password.length < 8) return "Password must be at least 8 characters";
    if (password !== confirmPassword) return "Passwords do not match";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const validationError = validateInputs();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setLoading(true);

      // Signup (function call - no conflict)
      const res = await signupUser({ name, email, password });
      
      // FIXED: Renamed local var to avoid shadowing imported 'signupUser'
      const createdUser = res.data?.user || res.data?.data?.user || { name, email };
      dispatch({ type: "SET_AUTH", payload: createdUser });

      // Refetch full user/profile (handles empty data)
      const profileRes = await getMe();
      const responseData = profileRes.data?.data || { user: createdUser, profile: null }; // SAFE: Fallback
      console.log("Safe profile data:", responseData);

      // Update with full data
      dispatch({ type: "SET_AUTH", payload: responseData.user });
      if (responseData.profile) {
        dispatch({ type: "SET_PROFILE", payload: responseData.profile });
        // Fetch plans if profile exists (rare post-signup)
        // const plansRes = await getCurrentPlans();
        // dispatch({ type: "SET_PLANS", payload: plansRes.data.data });
      } else {
        dispatch({ type: "PROFILE_NOT_FOUND" }); // Expected for new user
      }

      navigate("/onboarding", { replace: true });

    } catch (err) {
      console.error("Signup full error:", err);
      const apiMessage = err.response?.data?.message || err.message || "Signup failed";
      setError(apiMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Account</h1>
        <p className="text-gray-600 mb-6">Join FitGenius to start your journey</p>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full Name"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
            required
            autoComplete="name"
          />

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
            required
            autoComplete="email"
          />

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
            required
            autoComplete="new-password"
          />

          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm password"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
            required
            autoComplete="new-password"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-purple-600 text-white py-2 rounded-lg font-medium hover:bg-purple-700 transition disabled:bg-gray-400"
          >
            {loading ? "Creating..." : "Create Account"}
          </button>
        </form>

        <p className="text-center text-gray-600 text-sm mt-6">
          Already have an account?{" "}
          <button
            onClick={() => navigate("/auth/signin")}
            className="text-purple-600 font-medium hover:underline"
          >
            Sign in
          </button>
        </p>
      </div>
    </div>
  );
}