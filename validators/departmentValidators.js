import { body } from "express-validator";

export const createDepartmentValidator = [
  body("departmentName")
    .trim()
    .notEmpty()
    .withMessage("Department name is required"),

  body("departmentDescription")
    .trim()
    .notEmpty()
    .withMessage("Department description is required"),

  body("departmentLeader")
    .optional()
    .isMongoId()
    .withMessage("Department leader must be a valid member ID"),
];

export const updateDepartmentValidator = [
  body("departmentName").optional().trim(),

  body("departmentDescription").optional().trim(),

  body("departmentLeader")
    .optional()
    .isMongoId()
    .withMessage("Department leader must be a valid member ID"),
];