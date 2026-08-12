import { Resend } from "resend";

let _client: Resend | null = null;

export function getResend(): Resend {
  if (!_client) {
    const key = process.env.RESEND_API_KEY;
    if (!key) throw new Error("Missing environment variable: RESEND_API_KEY");
    _client = new Resend(key);
  }
  return _client;
}
