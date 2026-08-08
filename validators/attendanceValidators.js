import { body } from "express-validator";

export const createAttendanceValidator = [
  body("memberId")
    .notEmpty()
    .withMessage("Member ID is required")
    .isMongoId()
    .withMessage("Member ID must be a valid ID"),

  body("eventId")
    .notEmpty()
    .withMessage("Event ID is required")
    .isMongoId()
    .withMessage("Event ID must be a valid ID"),

  body("attendanceStatus")
    .notEmpty()
    .withMessage("Attendance status is required")
    .isIn(["present", "absent", "late"])
    .withMessage("Attendance status must be present, absent, or late"),

  body("checkInTime")
    .optional()
    .isISO8601()
    .withMessage("Check-in time must be a valid date/time"),
];

export const updateAttendanceValidator = [
  body("memberId").optional().isMongoId().withMessage("Member ID must be a valid ID"),

  body("eventId").optional().isMongoId().withMessage("Event ID must be a valid ID"),

  body("attendanceStatus")
    .optional()
    .isIn(["present", "absent", "late"])
    .withMessage("Attendance status must be present, absent, or late"),

  body("checkInTime")
    .optional()
    .isISO8601()
    .withMessage("Check-in time must be a valid date/time"),
];