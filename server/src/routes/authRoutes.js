import { Router } from "express";
import { z } from "zod";
import { login, logout, me, refresh } from "../controllers/authController.js";
import { requireHR } from "../middleware/auth.js";
import { validateBody } from "../middleware/validate.js";

const router=Router();
const loginSchema=z.object({email:z.string().email(),password:z.string().min(1).max(200)});
router.post("/login",validateBody(loginSchema),login);
router.post("/refresh",refresh);
router.post("/logout",logout);
router.get("/me",requireHR,me);
export default router;
