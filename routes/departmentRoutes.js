import express from "express";

import {
  createDepartment,
  getAllDepartments,
  getDepartmentById,
  updateDepartment,
  deleteDepartment,
} from "../controllers/departmentController.js";

import {
  authenticateUser,
  authorizeRoles,
} from "../middleware/authMiddleware.js";

import { validate } from "../middleware/validatorMiddleware.js";

import {
  createDepartmentValidator,
  updateDepartmentValidator,
} from "../validators/departmentValidators.js";

const router = express.Router();

router.get("/", authenticateUser, getAllDepartments);

router.get("/:id", authenticateUser, getDepartmentById);

// Admin only
router.post(
  "/",
  authenticateUser,
  authorizeRoles("admin"),
  createDepartment,
);

router.put(
  "/:id",
  authenticateUser,
  authorizeRoles("admin"),
  updateDepartment,
);

router.delete(
  "/:id",
  authenticateUser,
  authorizeRoles("admin"),
  deleteDepartment,
);


router.post(
  "/",
  authenticateUser,
  authorizeRoles("admin"),
  createDepartmentValidator,
  validate,
  createDepartment,
);

router.put(
  "/:id",
  authenticateUser,
  authorizeRoles("admin"),
  updateDepartmentValidator,
  validate,
  updateDepartment,
);

export default router;