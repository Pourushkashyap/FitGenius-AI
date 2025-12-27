import { Router } from "express";
import { register, login, logout,getMe } from "../controllers/login_controller.js";
import { verifyJWT } from "../middleware/auth_middleware.js"

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", verifyJWT, logout);
router.get("/me", verifyJWT, getMe);
export default router;
