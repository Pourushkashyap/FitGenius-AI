import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used inside AppProvider");
  }
  return context;
}

export function useAuth() {
  const { state, dispatch } = useAppContext();
  return {
    user: state.auth.user,
    isAuthenticated: state.auth.isAuthenticated,
    loading: state.auth.loading,
    dispatch,
  };
}

export function usePlans() {
  const { state } = useAppContext();
  return {
    nutrition: state.plans.nutrition,
    workoutPlan: state.plans.workoutPlan,
    dietPlan: state.plans.dietPlan,
  };
}
