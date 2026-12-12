import {
  CreateBucketCommand,
  HeadBucketCommand,
  ListBucketsCommand,
  S3Client,
} from '@aws-sdk/client-s3';
import { bucketNames, type Env } from '../config/env.js';

/**
 * S3-compatible object storage (RustFS locally; AWS S3 or MinIO later by
 * changing S3_* variables). All buckets are private: files are only ever
 * served through 1-hour signed URLs (added with the first feature that needs them).
 */
export function createStorage(env: Env): S3Client {
  return new S3Client({
    endpoint: env.S3_ENDPOINT,
    region: env.S3_REGION,
    forcePathStyle: env.S3_FORCE_PATH_STYLE,
    credentials: { accessKeyId: env.S3_ACCESS_KEY, secretAccessKey: env.S3_SECRET_KEY },
    maxAttempts: 2,
  });
}

/** Create any missing bucket. Safe to run on every start. */
export async function ensureBuckets(s3: S3Client, env: Env): Promise<string[]> {
  const created: string[] = [];
  for (const Bucket of bucketNames(env)) {
    try {
      await s3.send(new HeadBucketCommand({ Bucket }));
    } catch {
      await s3.send(new CreateBucketCommand({ Bucket }));
      created.push(Bucket);
    }
  }
  return created;
}

export async function checkStorage(s3: S3Client, env: Env): Promise<string> {
  const res = await s3.send(new ListBucketsCommand({}));
  const have = new Set((res.Buckets ?? []).map((b) => b.Name));
  const missing = bucketNames(env).filter((b) => !have.has(b));
  if (missing.length) throw new Error(`missing buckets: ${missing.join(', ')}`);
  return `${have.size} buckets`;
}
