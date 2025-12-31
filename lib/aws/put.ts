import { s3 } from "@/configs/s3";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { nanoid } from "nanoid";

type UploadParams = {
  file: File;
};

export async function put(
  { file }: UploadParams,
  path: string,
): Promise<string> {
  if (!file) {
    return "";
  }

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const ext = file.name.split(".").pop();
  const key = `ecommerce/${path}/${nanoid()}.${ext}`;

  try {
    const awsRes = await s3.send(
      new PutObjectCommand({
        Bucket: process.env.AWS_S3_BUCKET_NAME!,
        Key: key,
        Body: buffer,
        ContentType: file.type,
      }),
    );
    if (!awsRes || !awsRes.ETag) {
      return "";
    }
    return `${process.env.AWS_S3_PUBLIC_URL}/${key}`;
  } catch (error) {
    return "";
  }
}
