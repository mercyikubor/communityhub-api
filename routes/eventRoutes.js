import express from "express";
import {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent,
} from "../controllers/eventController.js";
import {
  authenticateUser,
  authorizeRoles,
} from "../middleware/authMiddleware.js";
import {
  createEventValidator,
  updateEventValidator,
} from "../validators/eventValidators.js";
import { validate } from "../middleware/validatorMiddleware.js";
import upload from "../uploads/uploads.js";

const router = express.Router();

router.get("/", authenticateUser, getAllEvents);

router.get("/:id", authenticateUser, getEventById);

// Admin only
router.post(
  "/",
  authenticateUser,
  authorizeRoles("admin"),
  upload.single("eventFlyer"),
  createEventValidator,
  validate,
  createEvent,
);

router.put(
  "/:id",
  authenticateUser,
  authorizeRoles("admin"),
  upload.single("eventFlyer"),
  updateEventValidator,
  validate,
  updateEvent,
);

router.delete("/:id", authenticateUser, authorizeRoles("admin"), deleteEvent);

export default router;
