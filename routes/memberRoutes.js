import express from "express";
import {
  getMyProfile,
  updateMyProfile,
  getMemberById,
  getAllMembersByAdmin,
  updateMemberByAdmin,
  deleteMemberByAdmin,
} from "../controllers/memberController.js";
import {
  authenticateUser,
  authorizeRoles,
} from "../middleware/authMiddleware.js";
import upload from "../uploads/uploads.js";

const router = express.Router();

router.get(
  "/profile",
  authenticateUser,
  authorizeRoles("member"),
  upload.single("profilePicture"),
  getMyProfile,
);
router.put(
  "/profile",
  authenticateUser,
  authorizeRoles("member"),
  updateMyProfile,
);
router.get(
  "/",
  authenticateUser,
  authorizeRoles("admin"),
  getAllMembersByAdmin,
);
router.get("/:id", authenticateUser, authorizeRoles("admin"), getMemberById);
router.put(
  "/:id",
  authenticateUser,
  authorizeRoles("admin"),
  updateMemberByAdmin,
);
router.delete(
  "/:id",
  authenticateUser,
  authorizeRoles("admin"),
  deleteMemberByAdmin,
);

export default router;
