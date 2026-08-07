import { body } from "express-validator";

export const registerValidator = [
  body("fullName").trim().notEmpty().withMessage("Full name is required"),

  body("email").trim().isEmail().withMessage("Enter a valid email"),

  body("password")
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters"),

  body("phoneNumber").trim().notEmpty().withMessage("Phone number is required"),
];

export const verifyEmailValidator = [
  body("email").trim().isEmail().withMessage("Enter a valid email"),

  body("otp")
    .trim()
    .notEmpty()
    .withMessage("OTP is required")
    .isLength({ min: 6, max: 6 })
    .withMessage("OTP must be 6 digits"),
];

export const resendVerificationOtpValidator = [
  body("email").trim().isEmail().withMessage("Enter a valid email"),
];

export const loginValidator = [
  body("email").trim().isEmail().withMessage("Enter a valid email"),

  body("password").notEmpty().withMessage("Password is required"),
];

export const requestPasswordResetValidator = [
  body("email").trim().isEmail().withMessage("Enter a valid email"),
];

export const resetPasswordValidator = [
  body("email").trim().isEmail().withMessage("Enter a valid email"),

  body("otp")
    .trim()
    .notEmpty()
    .withMessage("OTP is required")
    .isLength({ min: 6, max: 6 })
    .withMessage("OTP must be 6 digits"),

  body("newPassword")
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters"),
];
