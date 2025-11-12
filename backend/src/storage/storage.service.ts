import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { randomUUID } from 'crypto';

@Injectable()
export class StorageService {
    private readonly s3: S3Client;
    private readonly bucketName: string;

    constructor(private readonly configService: ConfigService) {
        this.s3 = new S3Client({
        region: this.configService.getOrThrow<string>('AWS_REGION'),
        credentials: {
            accessKeyId: this.configService.getOrThrow<string>('AWS_ACCESS_KEY_ID'),
            secretAccessKey: this.configService.getOrThrow<string>(
            'AWS_SECRET_ACCESS_KEY',
            ),
        },
        });
        this.bucketName = this.configService.getOrThrow<string>('AWS_S3_BUCKET_NAME');
    }

    async getPresignedUrl(
        orderNumber: string,
        fileName: string,
        contentType: string,
    ): Promise<{ url: string; key: string }> {
        const key = `orders/${orderNumber}/${randomUUID()}-${fileName}`;

        const command = new PutObjectCommand({
            Bucket: this.bucketName,
            Key: key,
            ContentType: contentType,
        });

        const url = await getSignedUrl(this.s3, command, { expiresIn: 3600 });

        return { url, key };
    }
}
