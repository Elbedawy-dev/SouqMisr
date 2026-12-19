import express from "express";
import { register, getMe , logOut} from "../controllers/registerController.js";
import { login } from "../controllers/loginController.js";
import { protect } from "../middlewares/authMiddleware.js"

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", protect, getMe);
router.post("/logout", logOut);

export default router;