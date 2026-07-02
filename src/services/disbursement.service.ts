import { BASE_URL, headers } from "../config/xendit";
import type { CreateDisbursementRequest } from "../types/xendit";

export async function createDisbursement(
  data: CreateDisbursementRequest
) {
  const response = await fetch(`${BASE_URL}/disbursements`, {
    method: "POST",
    headers,
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(JSON.stringify(result));
  }

  return result;
}