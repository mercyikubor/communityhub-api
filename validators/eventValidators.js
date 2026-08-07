import { body } from "express-validator";

export const createEventValidator = [
  body("eventName").trim().notEmpty().withMessage("Event name is required"),

  body("eventDescription")
    .trim()
    .notEmpty()
    .withMessage("Event description is required"),

  body("eventDate")
    .notEmpty()
    .withMessage("Event date is required")
    .isISO8601()
    .withMessage("Enter a valid date"),

  body("eventLocation")
    .trim()
    .notEmpty()
    .withMessage("Event location is required"),

  body("eventTime").optional().trim(),

  body("eventFlyer")
    .optional()
    .isURL()
    .withMessage("Event flyer must be a valid URL"),
];

export const updateEventValidator = [
  body("eventName").optional().trim(),

  body("eventDescription").optional().trim(),

  body("eventDate").optional().isISO8601().withMessage("Enter a valid date"),

  body("eventLocation").optional().trim(),

  body("eventTime").optional().trim(),

  body("eventStatus")
    .optional()
    .isIn(["Upcoming", "Ongoing", "Completed", "Cancelled", "Postponed"])
    .withMessage("Invalid event status"),

  body("eventFlyer")
    .optional()
    .isURL()
    .withMessage("Event flyer must be a valid URL"),
];
