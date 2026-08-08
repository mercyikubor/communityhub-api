import express from "express";
import {
  createAttendance,
  getAllAttendance,
  getAttendanceById,
  updateAttendance,
  deleteAttendance,
} from "../controllers/attendanceController.js";
import {
  authenticateUser,
  authorizeRoles,
} from "../middleware/authMiddleware.js";
import {
  createAttendanceValidator,
  updateAttendanceValidator,
} from "../validators/attendanceValidators.js";
import { validate } from "../middleware/validatorMiddleware.js";

const router = express.Router();

router.get("/", authenticateUser, getAllAttendance);

router.get("/:id", authenticateUser, getAttendanceById);

// Admin only
router.post(
  "/",
  authenticateUser,
  authorizeRoles("admin"),
  createAttendanceValidator,
  validate,
  createAttendance,
);

router.put(
  "/:id",
  authenticateUser,
  authorizeRoles("admin"),
  updateAttendanceValidator,
  validate,
  updateAttendance,
);

router.delete(
  "/:id",
  authenticateUser,
  authorizeRoles("admin"),
  deleteAttendance,
);

export default router;