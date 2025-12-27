import { Router } from "express";
import { verifyJWT } from "../middleware/auth_middleware.js";
import { getCurrentPlans } from "../controllers/plan_controller.js";

const router = Router();

router.get("/current", verifyJWT, getCurrentPlans);

export default router;
