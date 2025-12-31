import { s3 } from "@/configs/s3";
import { s3Handler } from "@/utils/s3Handler";
import { GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

export async function get(Key: string): Promise<string | null> {
  try {
    if (!Key) return null;

    const Bucket = process.env.AWS_S3_BUCKET_NAME;

    const command = new GetObjectCommand({
      Bucket,
      Key,
    });

    const result = await s3Handler(async () => {
      return await getSignedUrl(s3, command, { expiresIn: 30 * 60 });
    });

    return result.success ? result.data : null;
  } catch (error) {
    return "";
  }
}
