import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import AppLayout from "./components/AppLayout";

// Pages
import SignInPage from "./pages/auth/SignInPage.jsx";
import SignUpPage from "./pages/auth/SignUpPage.jsx";
import OnboardingPage from "./pages/onboarding/OnboardingPage.jsx";
import DashboardPage from "./pages/app/DashboardPage.jsx";
import WorkoutPlanPage from "./pages/app/WorkoutPlanPage.jsx";
import DietPlanPage from "./pages/app/DietPlanPage.jsx";
import ReportsPage from "./pages/app/ReportsPage.jsx";
import SettingsPage from "./pages/app/SettingPage.jsx";
import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/auth/signin" element={<SignInPage />} />
      <Route path="/auth/signup" element={<SignUpPage />} />

      <Route
        path="/app"
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="workout-plan" element={<WorkoutPlanPage />} />
        <Route path="diet-plan" element={<DietPlanPage />} />
        <Route path="reports" element={<ReportsPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/app/dashboard" replace />} />
    </Routes>
  );
}

export default App;