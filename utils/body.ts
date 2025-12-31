import { errorRes } from "@/utils/response";

export async function parseBody<T = any>(req: Request): Promise<T> {
  try {
    return (await req.json()) as T;
  } catch {
    throw errorRes("Invalid request body", 400);
  }
}

export async function parseFormBody<T = any>(req: Request): Promise<T> {
  try {
    return (await req.formData()) as T;
  } catch {
    throw errorRes("Invalid request form body", 400);
  }
}
