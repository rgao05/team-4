import { Router } from "express";
import {
  showAccount,
  updateAccName,
  makeAdmin,
} from "../controller/account.js";
import { requireLogin } from "../middleware/requireLogin.js";

const router = Router();

router.get("/account", requireLogin, showAccount);
router.post("/account/:id/name", requireLogin, updateAccName);
router.patch("/account/:id/admin", requireLogin, makeAdmin);

export default router;
