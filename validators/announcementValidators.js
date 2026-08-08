import { body } from "express-validator";

export const createAnnouncementValidator = [
  body("title").trim().notEmpty().withMessage("Title is required"),

  body("content").trim().notEmpty().withMessage("Content is required"),

  body("targetAudience")
    .optional()
    .isIn(["All Members", "Specific Departments"])
    .withMessage("Invalid target audience"),

  body("targetDepartments")
    .optional()
    .isArray()
    .withMessage("targetDepartments must be an array of department IDs"),

  body("targetDepartments.*")
    .optional()
    .isMongoId()
    .withMessage("Each targetDepartments entry must be a valid ID"),
];

export const updateAnnouncementValidator = [
  body("title").optional().trim(),

  body("content").optional().trim(),

  body("targetAudience")
    .optional()
    .isIn(["All Members", "Specific Departments"])
    .withMessage("Invalid target audience"),

  body("targetDepartments")
    .optional()
    .isArray()
    .withMessage("targetDepartments must be an array of department IDs"),

  body("targetDepartments.*")
    .optional()
    .isMongoId()
    .withMessage("Each targetDepartments entry must be a valid ID"),

  body("status")
    .optional()
    .isIn(["Active", "Archived"])
    .withMessage("Invalid status"),
];