import type { ReviewRecord, ReviewRequest } from "@codementor/shared";

const apiBaseUrl = import.meta.env.VITE_API_URL?.replace(/\/$/, "") ?? "";

async function readJsonResponse<T>(response: Response): Promise<T> {
  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    const message = payload && typeof payload === "object" && "message" in payload ? String((payload as { message?: string }).message ?? "Request failed") : "Request failed";
    throw new Error(message);
  }

  return payload as T;
}

export async function fetchReviewHistory(): Promise<ReviewRecord[]> {
  const response = await fetch(`${apiBaseUrl}/api/reviews`);
  const payload = await readJsonResponse<{ reviews: ReviewRecord[] }>(response);
  return payload.reviews;
}

export async function createCodeReview(request: ReviewRequest): Promise<ReviewRecord> {
  const response = await fetch(`${apiBaseUrl}/api/reviews`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(request)
  });

  const payload = await readJsonResponse<{ review: ReviewRecord }>(response);
  return payload.review;
}
