// import { useEffect, useReducer } from "react";
// import { AppContext } from "./useAppContext";
// import { getProfile } from "../api/profile";
// import { getCurrentPlans } from "../api/plans";

// const initialState = {
//   auth: {
//     user: null,
//     isAuthenticated: false,
//     loading: true,
//   },
//   onboarding: {
//     profile: null,
//     completed: false,
//     checked: false, // 🔥 KEY
//   },
//   plans: {
//     nutrition: null,
//     workoutPlan: null,
//     dietPlan: null,
//   },
// };

// function reducer(state, action) {
//   switch (action.type) {
//     case "SET_AUTH":
//       return {
//         ...state,
//         auth: {
//           user: action.payload,
//           isAuthenticated: true,
//           loading: false,
//         },
//       };

//     case "SET_PROFILE":
//       return {
//         ...state,
//         onboarding: {
//           profile: action.payload,
//           completed: true,
//           checked: true,
//         },
//       };

//     case "PROFILE_NOT_FOUND":
//       return {
//         ...state,
//         onboarding: {
//           profile: null,
//           completed: false,
//           checked: true,
//         },
//       };

//     case "SET_PLANS":
//       return {
//         ...state,
//         plans: action.payload,
//       };

//     case "AUTH_LOADED":
//       return {
//         ...state,
//         auth: { ...state.auth, loading: false },
//       };

//     case "LOGOUT":
//       return initialState;

//     default:
//       return state;
//   }
// }

// export function AppProvider({ children }) {
//   const [state, dispatch] = useReducer(reducer, initialState);

//   useEffect(() => {
//     const bootstrap = async () => {
//       try {
//         const res = await getProfile();

//         dispatch({
//           type: "SET_AUTH",
//           payload: res.data.data.user,
//         });

//         if (res.data.data.profile) {
//           dispatch({
//             type: "SET_PROFILE",
//             payload: res.data.data.profile,
//           });

//           const plansRes = await getCurrentPlans();
//           dispatch({
//             type: "SET_PLANS",
//             payload: plansRes.data.data,
//           });
//         } else {
//           dispatch({ type: "PROFILE_NOT_FOUND" });
//         }

//       } catch {
//         dispatch({ type: "PROFILE_NOT_FOUND" });
//       } finally {
//         dispatch({ type: "AUTH_LOADED" });
//       }
//     };

//     bootstrap();
//   }, []);

//   return (
//     <AppContext.Provider value={{ state, dispatch }}>
//       {children}
//     </AppContext.Provider>
//   );
// }


// src/context/AppContext.jsx
import { createContext, useReducer, useEffect } from "react";
import { getProfile } from "../api/profile";
import { getCurrentPlans } from "../api/plans";

export const AppContext = createContext(null);

const initialState = {
  auth: {
    user: null,
    isAuthenticated: false,
    loading: true,
  },
  onboarding: {
    profile: null,
    completed: false,
    checked: false,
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

    case "SET_PROFILE":
      return {
        ...state,
        onboarding: {
          profile: action.payload,
          completed: true,
          checked: true,
        },
      };

    case "PROFILE_NOT_FOUND":
      return {
        ...state,
        onboarding: {
          profile: null,
          completed: false,
          checked: true,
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
        const res = await getProfile();

        // ✅ JWT verified → save user once
        dispatch({
          type: "SET_AUTH",
          payload: res.data.data.user,
        });

        const profile = res.data.data.profile;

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
      } catch {
        dispatch({ type: "PROFILE_NOT_FOUND" });
      } finally {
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
