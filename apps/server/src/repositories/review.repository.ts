import { prisma } from "../config/prisma.js";

type ReviewCreateData = Parameters<typeof prisma.review.create>[0]["data"];

export const reviewRepository = {
  create(data: ReviewCreateData) {
    return prisma.review.create({ data });
  },
  listRecent(limit = 20) {
    return prisma.review.findMany({
      orderBy: { createdAt: "desc" },
      take: limit
    });
  }
};
