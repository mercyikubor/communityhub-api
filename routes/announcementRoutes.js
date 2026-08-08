import express from "express";
import {
  createAnnouncement,
  getAllAnnouncements,
  getAnnouncementById,
  updateAnnouncement,
  deleteAnnouncement,
} from "../controllers/announcementController.js";
import {
  authenticateUser,
  authorizeRoles,
} from "../middleware/authMiddleware.js";
import {
  createAnnouncementValidator,
  updateAnnouncementValidator,
} from "../validators/announcementValidators.js";
import { validate } from "../middleware/validatorMiddleware.js";
import upload from "../uploads/uploads.js";

const router = express.Router();

router.get("/", authenticateUser, getAllAnnouncements);

router.get("/:id", authenticateUser, getAnnouncementById);

// Admin only
router.post(
  "/",
  authenticateUser,
  authorizeRoles("admin"),
  upload.single("attachment"),
  createAnnouncementValidator,
  validate,
  createAnnouncement,
);

router.put(
  "/:id",
  authenticateUser,
  authorizeRoles("admin"),
  upload.single("attachment"),
  updateAnnouncementValidator,
  validate,
  updateAnnouncement,
);

router.delete(
  "/:id",
  authenticateUser,
  authorizeRoles("admin"),
  deleteAnnouncement,
);

export default router;