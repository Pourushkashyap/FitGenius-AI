// import express from "express";
// import cors from "cors";

// const router = express.Router();

// // 🔥 APPLY CORS AGAIN AT ROUTER LEVEL
// router.use(
//   cors({
//     origin: "http://localhost:5173",
//     credentials: true,
//   })
// );

// router.use(express.json());

// // import sub routes
// import authRoutes from "./auth_routes.js";
// import profileRoutes from "./profile_routes.js";
// import planRoutes from "./plan_routes.js";

// router.use("/auth", authRoutes);
// router.use("/profile", profileRoutes);
// router.use("/plans", planRoutes);

// export default router;


import express from "express";
// Removed cors import/use - rely on manual CORS in server.js to avoid conflicts

const router = express.Router();

router.use(express.json());

// import sub routes
import authRoutes from "./auth_routes.js";
import profileRoutes from "./profile_routes.js";
import planRoutes from "./plan_routes.js";

router.use("/auth", authRoutes);
router.use("/profile", profileRoutes);
router.use("/plans", planRoutes);

export default router;