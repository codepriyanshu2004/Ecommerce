import express from "express";

import isLoggedIn from "../middleware/auth.middleware.js";
import { login, logout, register } from "../controllers/user.controllers.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout",isLoggedIn,logout)

export default router;