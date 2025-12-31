import crypto from "crypto";

export function getOTP(): string {
  return crypto.randomInt(0, 10000).toString().padStart(4, "0");
}
