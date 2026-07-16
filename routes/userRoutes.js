import express from "express";
import { requireSignIn } from "../middlewares/authMiddleware/auth.js";
import {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,   
  softDeleteUser,
  restoreUser,
  permanentDeleteUser,
} from "../controllers/authController/userController.js";

const router = express.Router();

router.get("/", requireSignIn, getAllUsers);
router.get("/:id", requireSignIn, getUserById);
router.post("/", requireSignIn, createUser);
router.put("/:id", requireSignIn, updateUser);
router.patch("/:id/soft-delete", requireSignIn, softDeleteUser);
router.patch("/:id/restore", requireSignIn, restoreUser);
router.delete("/:id/permanent", requireSignIn, permanentDeleteUser);

export default router;
