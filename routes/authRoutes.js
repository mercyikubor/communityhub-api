import express from "express";
import {
  registerUser,
  verifyEmail,
  resendVerificationOtp,
  loginUser,
  requestPasswordReset,
  resetPassword,
} from "../controllers/authController.js";
import {
  registerValidator,
  verifyEmailValidator,
  resendVerificationOtpValidator,
  loginValidator,
  requestPasswordResetValidator,
  resetPasswordValidator,
} from "../validators/authValidators.js";
import { validate } from "../middleware/validatorMiddleware.js";
import { authLimiter } from "../middleware/rateLimiter.js";

const router = express.Router();

router.post(
  "/register",
  authLimiter,
  registerValidator,
  validate,
  registerUser,
);
router.post(
  "/verify-email",
  authLimiter,
  verifyEmailValidator,
  validate,
  verifyEmail,
);
router.post(
  "/resend-verification-otp",
  authLimiter,
  resendVerificationOtpValidator,
  validate,
  resendVerificationOtp,
);
router.post("/login", authLimiter, loginValidator, validate, loginUser);
router.post(
  "/request-password-reset",
  authLimiter,
  requestPasswordResetValidator,
  validate,
  requestPasswordReset,
);
router.post(
  "/reset-password",
  authLimiter,
  resetPasswordValidator,
  validate,
  resetPassword,
);

export default router;
