import { errorRes } from "@/utils/response";

export function validateFields(fields: Record<string, unknown>): true {
  for (const [key, value] of Object.entries(fields)) {
    if (
      value === undefined ||
      value === null ||
      (typeof value === "string" && value.trim() === "")
    ) {
      throw errorRes(`${key} is required`, 400);
    }
  }
  return true;
}
