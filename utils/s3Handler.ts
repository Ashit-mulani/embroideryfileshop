export type S3HandlerResult<T> = {
  success: boolean;
  data: T | null;
  error?: string;
};

export const s3Handler = async <T>(
  fn: () => Promise<T>,
): Promise<S3HandlerResult<T>> => {
  try {
    const data = await fn();
    return { success: true, data };
  } catch (err: any) {
    let message =
      "There was a problem storing or accessing your file in the cloud. Please try again later.";
    if (err && typeof err === "object" && "message" in err) {
      message = `Cloud storage error: ${(err as { message: string }).message}`;
    }
    return { success: false, data: null, error: message };
  }
};
