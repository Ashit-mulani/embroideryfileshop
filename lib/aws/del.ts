import { s3 } from "@/configs/s3";
import { s3Handler } from "@/utils/s3Handler";
import { DeleteObjectCommand } from "@aws-sdk/client-s3";

export async function del(Key: string): Promise<boolean> {
    try {
        if (!Key) return false;

        const Bucket = process.env.AWS_S3_BUCKET_NAME;

        const command = new DeleteObjectCommand({
            Bucket,
            Key,
        });

        const result = await s3Handler(async () => {
            return await s3.send(command);
        });

        return !!result.success;
    } catch (error) {
        return false;
    }
}
