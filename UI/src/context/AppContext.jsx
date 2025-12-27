import { createContext, useReducer, useEffect } from "react";
import { getMe } from "../api/auth";
import { getCurrentPlans } from "../api/plans";

export const AppContext = createContext(null);

const initialState = {
  auth: {
    user: null,
    isAuthenticated: false,
    loading: true,
  },
  plans: {
    nutrition: null,
    workoutPlan: null,
    dietPlan: null,
  },
};

function reducer(state, action) {
  switch (action.type) {
    case "SET_AUTH":
      return {
        ...state,
        auth: {
          user: action.payload,
          isAuthenticated: true,
          loading: false,
        },
      };

    case "SET_PLANS":
      return {
        ...state,
        plans: action.payload,
      };

    case "AUTH_LOADED":
      return {
        ...state,
        auth: { ...state.auth, loading: false },
      };

    case "LOGOUT":
      return initialState;

    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const bootstrap = async () => {
      try {
        // ✅ Load user
        const meRes = await getMe();
        dispatch({
          type: "SET_AUTH",
          payload: meRes.data.data.user,
        });

        // ✅ Load plans ONLY after auth
        const plansRes = await getCurrentPlans();
        dispatch({
          type: "SET_PLANS",
          payload: plansRes.data.data,
        });

      } catch (err) {
        dispatch({ type: "AUTH_LOADED" });
      }
    };

    bootstrap();
  }, []);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}
