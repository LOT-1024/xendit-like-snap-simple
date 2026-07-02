export interface CreateInvoiceRequest {
  external_id: string;
  amount: number;
  payer_email: string;
  description: string;
}

export interface CreateDisbursementRequest {
  external_id: string;
  amount: number;
  bank_code: string;
  account_holder_name: string;
  account_number: string;
  description?: string;
}