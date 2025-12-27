// // pages/auth/SignInPage.jsx
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../../hooks/useAppContext";
// import { loginUser } from "../../api/auth";

// export default function SignInPage() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const navigate = useNavigate();
//   const { dispatch } = useAuth();

//   const handleSubmit = async (e) => {
//   e.preventDefault();
//   setError("");

//   try {
//     setLoading(true);

//     const res = await loginUser({ email, password });

//     // FIXED: Use res.data.data.user to match Apiresponse wrapper
//     dispatch({
//       type: "SET_AUTH",
//       payload: res.data.data.user,
//     });

//     // Navigate - ProtectedRoute will handle profile check
//     navigate("/app/dashboard", { replace: true });

//   } catch (err) {
//     setError(err?.response?.data?.message || "Login failed");
//   } finally {
//     setLoading(false);
//   }
// };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center p-4">
//       <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
//         <h1 className="text-3xl font-bold text-gray-900 mb-2">
//           Welcome Back
//         </h1>
//         <p className="text-gray-600 mb-6">
//           Sign in to your FitGenius account
//         </p>

//         {error && (
//           <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 text-sm">
//             {error}
//           </div>
//         )}

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <input
//             type="email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             placeholder="you@example.com"
//             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
//             required
//           />

//           <input
//             type="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             placeholder="••••••••"
//             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
//             required
//           />

//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full bg-purple-600 text-white py-2 rounded-lg font-medium hover:bg-purple-700 transition disabled:bg-gray-400"
//           >
//             {loading ? "Signing in..." : "Sign In"}
//           </button>
//         </form>

//         <p className="text-center text-gray-600 text-sm mt-6">
//           Don't have an account?{" "}
//           <button
//             onClick={() => navigate("/auth/signup")}
//             className="text-purple-600 font-medium hover:underline"
//           >
//             Sign up
//           </button>
//         </p>
//       </div>
//     </div>
//   );
// }

// pages/auth/SignInPage.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAppContext";
import { loginUser } from "../../api/auth";
import { getProfile } from "../../api/profile"; // NEW: Import for refetch
import { getCurrentPlans } from "../../api/plans"; // NEW: Import for refetch

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { dispatch } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      const res = await loginUser({ email, password });
      dispatch({
        type: "SET_AUTH",
        payload: res.data.data.user,
      });

      // NEW: Refetch profile/plans after login to sync state (fixes loading + undefined user)
      const profileRes = await getProfile();
      // Update user with full details from profile fetch
      dispatch({
        type: "SET_AUTH",
        payload: profileRes.data.data.user,
      });

      const { profile } = profileRes.data.data;
      if (profile) {
        dispatch({
          type: "SET_PROFILE",
          payload: profile,
        });
        const plansRes = await getCurrentPlans();
        dispatch({
          type: "SET_PLANS",
          payload: plansRes.data.data,
        });
      } else {
        dispatch({ type: "PROFILE_NOT_FOUND" });
      }

      // ProtectedRoute will now see correct completed state and redirect appropriately
      navigate("/app/dashboard", { replace: true });

    } catch (err) {
      setError(err?.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome Back
        </h1>
        <p className="text-gray-600 mb-6">
          Sign in to your FitGenius account
        </p>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
            required
          />

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-purple-600 text-white py-2 rounded-lg font-medium hover:bg-purple-700 transition disabled:bg-gray-400"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="text-center text-gray-600 text-sm mt-6">
          Don't have an account?{" "}
          <button
            onClick={() => navigate("/auth/signup")}
            className="text-purple-600 font-medium hover:underline"
          >
            Sign up
          </button>
        </p>
      </div>
    </div>
  );
}