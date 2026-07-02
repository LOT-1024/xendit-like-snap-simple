import { BASE_URL, headers } from "../config/xendit";
import type { CreateInvoiceRequest } from "../types/xendit";

export async function createInvoice(data: CreateInvoiceRequest) {
  const response = await fetch(`${BASE_URL}/v2/invoices`, {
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