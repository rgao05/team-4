import { Router } from "express";
import { registerUser } from "../controller/auth.js";
import { loginUser } from "../controller/auth.js";
import { logoutUser } from "../controller/auth.js";
import { requireLogin } from "../middleware/requireLogin.js";

const router = Router();

router.get("/login", (req, res) => {
  res.render("login", { title: "Login" });
});

router.get("/register", (req, res) => {
  res.render("register", { title: "Register" });
});

router.post("/login", loginUser);

router.post("/register", registerUser);

router.post("/logout", requireLogin, logoutUser);

export default router;
