import { Router } from "express";
import {
  createProfile,
  getProfile,
  updateProfile,
} from "../controllers/profile_controller.js";
import { verifyJWT } from "../middleware/auth_middleware.js";

const router = Router();

router.post("/", verifyJWT, createProfile);   // onboarding (once)
router.get("/", verifyJWT, getProfile);        // fetch profile
router.patch("/", verifyJWT, updateProfile);   // update profile

export default router;
