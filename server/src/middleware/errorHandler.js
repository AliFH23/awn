import { env } from "../config/env.js";
import { AppError } from "../utils/AppError.js";

// أي رابط مش موجود
export const notFound = (req, res, next) => {
  next(new AppError("Route not found", 404));
};

// معالج الأخطاء المركزي
export const errorHandler = (err, req, res, next) => {
  // 1) نحوّل أخطاء Mongoose لأخطاء مفهومة 🆕
  if (err.name === "ValidationError") {
    const message = Object.values(err.errors)
      .map((e) => e.message)
      .join(", ");
    err = new AppError(message, 400);
  }

  if (err.code === 11000) {
    err = new AppError("Duplicate value", 409);
  }

  // 2) نحدد رقم الحالة
  const statusCode = err.statusCode ?? err.status ?? 500;
  const isServerError = statusCode >= 500;

  if (isServerError) console.error(err);

  // 3) نبعت الرد
  res.status(statusCode).json({
    success: false,
    message: isServerError ? "Internal server error" : err.message,
    ...(env.isProd ? {} : { stack: err.stack }),
  });
};