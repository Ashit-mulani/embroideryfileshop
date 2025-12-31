import { errorRes } from "@/utils/response";
import logger from "./logger";
import { parseMongoError } from "./mongoError";

type Handler = (req: Request) => Promise<Response>;

export function funcHandler(handler: Handler) {
  return async function (req: Request): Promise<Response> {
    try {
      return await handler(req);
    } catch (error: any) {
      const parsed = parseMongoError(error);

      if (parsed) {
        return errorRes(parsed.message, parsed.status);
      }

      let from = undefined;
      try {
        from = req.url || undefined;
      } catch (e) {
        from = undefined;
      }
      if (error instanceof Response) {
        return error;
      }
      logger.error({ error, url: from }, "Unhandled API error or Server down");
      return errorRes("Server down. Please try again later.", 500);
    }
  };
}
