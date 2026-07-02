const secretKey = process.env.XENDIT_SECRET_KEY!;

export const headers = {
  Authorization: `Basic ${Buffer.from(secretKey + ":").toString("base64")}`,
  "Content-Type": "application/json",
};

export const BASE_URL = "https://api.xendit.co";