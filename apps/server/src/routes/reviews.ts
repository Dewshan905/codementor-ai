import { Router } from "express";
import { reviewRequestSchema } from "@codementor/shared";
import { reviewService } from "../services/review.service.js";
import { asyncHandler } from "../utils/async-handler.js";

export const reviewsRouter = Router();

reviewsRouter.get(
  "/",
  asyncHandler(async (_req, res) => {
    const reviews = await reviewService.listReviews();
    res.json({ reviews });
  })
);

reviewsRouter.post(
  "/",
  asyncHandler(async (req, res) => {
    const payload = reviewRequestSchema.parse(req.body);
    const review = await reviewService.reviewCode(payload);
    res.status(201).json({ review });
  })
);
