/**
 * Cloudflare R2 Storage Service
 *
 * Centralized service for all R2 storage operations, replacing Supabase Storage.
 * Provides API for S3 image upload, deletion, and management.
 */

import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
  DeleteObjectsCommand,
  HeadObjectCommand,
  ListObjectsV2Command,
  CopyObjectCommand,
  GetObjectCommand,
} from "@aws-sdk/client-s3";
import { log } from "@/shared/utils/logging";
import {
  R2_AUDIO_PUBLIC_URL,
  R2_IMAGES_PUBLIC_URL,
  isR2PublicHost,
} from "@/shared/config/r2-public-urls";

/**
 * The bucket used when a caller does not name one.
 *
 * This was `CLOUDFLARE_R2_BUCKET_NAME`, read from the environment with this
 * exact string as its fallback — and every environment set it to that same
 * string, so the knob was never turned. Worse, it implied a flexibility the
 * other three buckets never had: `pathology-bites-audio`, `-videos` and `-data`
 * are all named inline at their call sites. One configurable bucket and three
 * literals is not a convention, and the env var was the half that lied.
 */
const DEFAULT_BUCKET = "pathology-bites-images";

// R2 Configuration - Load dynamically to support scripts
function getR2Config() {
  const CLOUDFLARE_ACCOUNT_ID = process.env.CLOUDFLARE_ACCOUNT_ID;
  const CLOUDFLARE_R2_ACCESS_KEY_ID = process.env.CLOUDFLARE_R2_ACCESS_KEY_ID;
  const CLOUDFLARE_R2_SECRET_ACCESS_KEY = process.env.CLOUDFLARE_R2_SECRET_ACCESS_KEY;
  // Trimmed (and trailing slashes dropped): the production variable picked up two
  // trailing newlines in Nov 2026, and every upload saved a URL with "\n\n" in it.
  const CLOUDFLARE_R2_PUBLIC_URL = (
    process.env.CLOUDFLARE_R2_PUBLIC_URL?.trim() || R2_IMAGES_PUBLIC_URL
  ).replace(/\/+$/, "");

  if (!CLOUDFLARE_ACCOUNT_ID || !CLOUDFLARE_R2_ACCESS_KEY_ID || !CLOUDFLARE_R2_SECRET_ACCESS_KEY) {
    throw new Error(
      "Missing required Cloudflare R2 environment variables. Please check CLOUDFLARE_ACCOUNT_ID, CLOUDFLARE_R2_ACCESS_KEY_ID, and CLOUDFLARE_R2_SECRET_ACCESS_KEY."
    );
  }

  return {
    CLOUDFLARE_ACCOUNT_ID,
    CLOUDFLARE_R2_ACCESS_KEY_ID,
    CLOUDFLARE_R2_SECRET_ACCESS_KEY,
    defaultBucket: DEFAULT_BUCKET,
    CLOUDFLARE_R2_PUBLIC_URL,
  };
}

// Create R2 client dynamically
function createR2Client() {
  const config = getR2Config();

  return new S3Client({
    region: "auto",
    endpoint: `https://${config.CLOUDFLARE_ACCOUNT_ID}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: config.CLOUDFLARE_R2_ACCESS_KEY_ID,
      secretAccessKey: config.CLOUDFLARE_R2_SECRET_ACCESS_KEY,
    },
    forcePathStyle: false,
  });
}

export interface R2UploadResult {
  url: string;
  key: string;
  size: number;
  contentType: string;
}

export interface R2FileInfo {
  size: number;
  lastModified: Date;
  contentType: string;
  exists: boolean;
}

export interface R2FileListItem {
  key: string;
  url: string;
  size: number;
  lastModified: Date;
  contentType?: string;
  etag?: string;
}

export interface R2ListResult {
  files: R2FileListItem[];
  totalCount: number;
  isTruncated: boolean;
  nextContinuationToken?: string;
  prefix?: string;
}

/**
 * Upload file to R2 storage
 */
export async function uploadToR2(
  file: File | Buffer,
  key: string,
  options: {
    contentType?: string;
    metadata?: Record<string, string>;
    cacheControl?: string;
    bucket?: string;
  } = {}
): Promise<R2UploadResult> {
  try {
    const config = getR2Config();
    const r2Client = createR2Client();

    const contentType =
      options.contentType || (file instanceof File ? file.type : "application/octet-stream");
    const fileBuffer = file instanceof File ? Buffer.from(await file.arrayBuffer()) : file;
    const bucketName = options.bucket || config.defaultBucket;

    const command = new PutObjectCommand({
      Bucket: bucketName,
      Key: key,
      Body: fileBuffer,
      ContentType: contentType,
      CacheControl: options.cacheControl || "public, max-age=31536000, immutable",
      Metadata: options.metadata || {},
    });

    await r2Client.send(command);

    // Use getR2PublicUrl so bucket-specific public domains are resolved correctly
    const publicUrl = getR2PublicUrl(key, bucketName);

    return {
      url: publicUrl,
      key,
      size: fileBuffer.length,
      contentType,
    };
  } catch (error) {
    throw new Error(`Failed to upload to R2: ${error}`);
  }
}

/**
 * Delete single file from R2 storage
 */
export async function deleteFromR2(key: string, bucket?: string): Promise<void> {
  try {
    const config = getR2Config();
    const r2Client = createR2Client();

    const bucketName = bucket || config.defaultBucket;

    const command = new DeleteObjectCommand({
      Bucket: bucketName,
      Key: key,
    });

    await r2Client.send(command);
  } catch (error) {
    throw new Error(`Failed to delete from R2: ${error}`);
  }
}

/**
 * Delete multiple files from R2 storage
 */
export async function bulkDeleteFromR2(
  keys: string[],
  bucket?: string
): Promise<{ deleted: string[]; errors: string[] }> {
  const result = { deleted: [] as string[], errors: [] as string[] };

  if (keys.length === 0) return result;

  try {
    const config = getR2Config();
    const r2Client = createR2Client();

    const bucketName = bucket || config.defaultBucket;

    // R2 supports bulk delete up to 1000 objects
    const chunks = [];
    for (let i = 0; i < keys.length; i += 1000) {
      chunks.push(keys.slice(i, i + 1000));
    }

    for (const chunk of chunks) {
      try {
        const command = new DeleteObjectsCommand({
          Bucket: bucketName,
          Delete: {
            Objects: chunk.map((key) => ({ Key: key })),
          },
        });

        const response = await r2Client.send(command);

        // Track successful deletions
        response.Deleted?.forEach((deleted) => {
          if (deleted.Key) result.deleted.push(deleted.Key);
        });

        // Track errors
        response.Errors?.forEach((error) => {
          result.errors.push(`${error.Key}: ${error.Message}`);
        });
      } catch (error) {
        chunk.forEach((key) => {
          result.errors.push(`${key}: ${error}`);
        });
      }
    }
  } catch (error) {
    keys.forEach((key) => {
      result.errors.push(`${key}: ${error}`);
    });
  }

  return result;
}

/**
 * Get file information from R2 storage
 */
export async function getR2FileInfo(key: string): Promise<R2FileInfo | null> {
  try {
    const config = getR2Config();
    const r2Client = createR2Client();

    const command = new HeadObjectCommand({
      Bucket: config.defaultBucket,
      Key: key,
    });

    const response = await r2Client.send(command);

    return {
      size: response.ContentLength || 0,
      lastModified: response.LastModified || new Date(),
      contentType: response.ContentType || "application/octet-stream",
      exists: true,
    };
  } catch (error) {
    if (error.name === "NotFound" || error.$metadata?.httpStatusCode === 404) {
      return {
        size: 0,
        lastModified: new Date(),
        contentType: "application/octet-stream",
        exists: false,
      };
    }
    return null;
  }
}

/**
 * Get file content from R2 storage
 */
export async function getFileContent(bucket: string, key: string): Promise<Uint8Array | null> {
  try {
    const r2Client = createR2Client();

    const command = new GetObjectCommand({
      Bucket: bucket,
      Key: key,
    });

    const response = await r2Client.send(command);

    if (!response.Body) {
      return null;
    }

    // Convert stream to bytes
    const chunks: Uint8Array[] = [];
    const stream = response.Body as {
      transformToByteArray?: () => Promise<Uint8Array>;
      getReader?: () => ReadableStreamDefaultReader<Uint8Array>;
      [Symbol.asyncIterator]?: () => AsyncIterator<Uint8Array>;
    };

    // Handle different stream types
    if (stream.transformToByteArray) {
      // AWS SDK v3 stream
      return await stream.transformToByteArray();
    } else if (stream.getReader) {
      // Web Streams API
      const reader = stream.getReader();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value) chunks.push(value);
      }
    } else if (stream[Symbol.asyncIterator]) {
      // Node.js stream
      for await (const chunk of stream as AsyncIterable<Uint8Array>) {
        chunks.push(chunk);
      }
    }

    // Combine all chunks
    const totalLength = chunks.reduce((acc, chunk) => acc + chunk.length, 0);
    const result = new Uint8Array(totalLength);
    let offset = 0;

    for (const chunk of chunks) {
      result.set(chunk, offset);
      offset += chunk.length;
    }

    return result;
  } catch (error) {
    if (error.name === "NoSuchKey" || error.$metadata?.httpStatusCode === 404) {
      return null;
    }
    throw error;
  }
}

/** A stored file and the version it is at (its ETag), for edits that must not overwrite each other. */
export interface VersionedFile {
  body: Uint8Array;
  version: string;
  lastModified: Date | null;
}

const bareEtag = (etag: string | undefined) => (etag ?? "").replace(/^W\/|"/g, "");
const httpStatus = (error: unknown) =>
  (error as { $metadata?: { httpStatusCode?: number } })?.$metadata?.httpStatusCode;

/** Read a file with its version; null when there is no such file. */
export async function getVersionedFile(bucket: string, key: string): Promise<VersionedFile | null> {
  try {
    const r = await createR2Client().send(new GetObjectCommand({ Bucket: bucket, Key: key }));
    return {
      body: await r.Body!.transformToByteArray(),
      version: bareEtag(r.ETag),
      lastModified: r.LastModified ?? null,
    };
  } catch (error) {
    if (httpStatus(error) === 404) return null;
    throw error;
  }
}

/**
 * Write a private file only if it is still at `expected` (null = only if it does not exist yet).
 * R2 checks and writes in one step. Returns the new version, or null when someone else got there first.
 */
export async function putFileIfVersion(
  bucket: string,
  key: string,
  body: string | Uint8Array,
  contentType: string,
  expected: string | null
): Promise<string | null> {
  try {
    const r = await createR2Client().send(
      new PutObjectCommand({
        Bucket: bucket,
        Key: key,
        Body: body,
        ContentType: contentType,
        CacheControl: "private, no-store",
        ...(expected === null ? { IfNoneMatch: "*" } : { IfMatch: `"${expected}"` }),
      })
    );
    return bareEtag(r.ETag);
  } catch (error) {
    if (httpStatus(error) === 412 || httpStatus(error) === 409) return null;
    throw error;
  }
}

/**
 * Generate R2 public URL for a given key
 * Returns public URL for public buckets, or indicates private access needed
 */
export function getR2PublicUrl(key: string, bucket?: string): string {
  try {
    const config = getR2Config();
    const bucketName = bucket || config.defaultBucket;

    // Public access buckets
    if (bucketName === "pathology-bites-images") {
      return `${config.CLOUDFLARE_R2_PUBLIC_URL}/${key}`;
    }

    // Audio bucket
    if (bucketName === "pathology-bites-audio") {
      return `${R2_AUDIO_PUBLIC_URL}/${key}`;
    }

    // Video bucket
    if (bucketName === "pathology-bites-videos") {
      const videoPublicUrl =
        process.env.CLOUDFLARE_R2_VIDEO_PUBLIC_URL ||
        process.env.NEXT_PUBLIC_CLOUDFLARE_R2_VIDEO_PUBLIC_URL;
      if (videoPublicUrl) {
        return `${videoPublicUrl}/${key}`;
      }
      // No public domain configured: treat as private.
      return `[PRIVATE:${bucketName}]${key}`;
    }

    // For private buckets, return a placeholder that indicates signed URL needed
    return `[PRIVATE:${bucketName}]${key}`;
  } catch {
    // Fallback for client-side or when env vars are not available
    const bucketName = bucket || "pathology-bites-images";

    // Public access buckets
    if (bucketName === "pathology-bites-images") {
      const publicUrl = (
        process.env.NEXT_PUBLIC_CLOUDFLARE_R2_PUBLIC_URL?.trim() ||
        process.env.CLOUDFLARE_R2_PUBLIC_URL?.trim() ||
        R2_IMAGES_PUBLIC_URL
      ).replace(/\/+$/, "");
      return `${publicUrl}/${key}`;
    }

    // Audio bucket
    if (bucketName === "pathology-bites-audio") {
      return `${R2_AUDIO_PUBLIC_URL}/${key}`;
    }

    // Video bucket
    if (bucketName === "pathology-bites-videos") {
      const videoPublicUrl =
        process.env.CLOUDFLARE_R2_VIDEO_PUBLIC_URL ||
        process.env.NEXT_PUBLIC_CLOUDFLARE_R2_VIDEO_PUBLIC_URL;
      if (videoPublicUrl) {
        return `${videoPublicUrl}/${key}`;
      }
      // No public domain configured: treat as private.
      return `[PRIVATE:${bucketName}]${key}`;
    }

    // For private buckets, return a placeholder that indicates signed URL needed
    return `[PRIVATE:${bucketName}]${key}`;
  }
}

/**
 * Extract R2 key from public URL
 */
export function extractR2KeyFromUrl(url: string): string | null {
  try {
    const urlObj = new URL(url);
    if (isR2PublicHost(urlObj.hostname)) {
      return urlObj.pathname.substring(1); // Remove leading slash
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Generate standardized storage path for images in library folder
 * Format: library/YYYYMMDDHHMMSS-{cleaned-title}.{ext}
 * Only includes timestamp and title, no description or metadata
 */
export function generateImageStoragePath(
  title: string,
  extension: string,
  _category: string
): string {
  const now = new Date();
  const dateStr = now.toISOString().slice(0, 19).replace(/[-:T]/g, "").slice(0, 14); // YYYYMMDDHHMMSS (no hyphens)

  // Clean title with graceful special character handling
  const cleanedTitle = title
    .toLowerCase()
    .trim()
    // Replace common special characters with meaningful equivalents
    .replace(/&/g, "and")
    .replace(/\+/g, "plus")
    .replace(/%/g, "percent")
    .replace(/@/g, "at")
    .replace(/\$/g, "dollar")
    // Replace whitespace and punctuation with single hyphens
    .replace(/[\s\-_]+/g, "-") // Multiple spaces, hyphens, underscores → single hyphen
    .replace(/[^\w\-]/g, "-") // Non-word characters (except existing hyphens) → hyphen
    .replace(/-+/g, "-") // Multiple consecutive hyphens → single hyphen
    .replace(/^-+|-+$/g, ""); // Remove leading/trailing hyphens

  // Format: library/YYYYMMDDHHMMSS-{cleaned-title}.{ext}
  return `library/${dateStr}-${cleanedTitle}.${extension.toLowerCase()}`;
}

/**
 * List files in R2 storage with pagination support
 */
export async function listR2Files(
  options: {
    prefix?: string;
    maxKeys?: number;
    continuationToken?: string;
    bucket?: string;
  } = {}
): Promise<R2ListResult> {
  try {
    const config = getR2Config();
    const r2Client = createR2Client();

    // Use provided bucket or default to configured bucket
    const bucketName = options.bucket || config.defaultBucket;

    const command = new ListObjectsV2Command({
      Bucket: bucketName,
      Prefix: options.prefix,
      MaxKeys: Math.min(options.maxKeys || 1000, 1000), // AWS S3 limit is 1000
      ContinuationToken: options.continuationToken,
    });

    const response = await r2Client.send(command);

    const files: R2FileListItem[] = (response.Contents || []).map((object) => ({
      key: object.Key || "",
      url: getR2PublicUrl(object.Key || "", bucketName),
      size: object.Size || 0,
      lastModified: object.LastModified || new Date(),
      etag: object.ETag,
    }));

    return {
      files,
      totalCount: response.KeyCount || 0,
      isTruncated: response.IsTruncated || false,
      nextContinuationToken: response.NextContinuationToken,
      prefix: options.prefix,
    };
  } catch (error) {
    throw new Error(`Failed to list R2 files: ${error}`);
  }
}

/**
 * Generate storage path for data files
 */
export function generateDataStoragePath(filename: string): string {
  return `data/${filename}`;
}

/**
 * Generate standardized storage path for audio files
 * Format: library/YYYYMMDDHHMMSS-{cleaned-title}.{ext}
 * Only includes timestamp and title, no description or metadata
 */
export function generateAudioStoragePath(title: string, extension: string): string {
  const now = new Date();
  const dateStr = now.toISOString().slice(0, 19).replace(/[-:T]/g, "").slice(0, 14);

  const cleanedTitle = title
    .toLowerCase()
    .trim()
    // Replace common special characters with meaningful equivalents
    .replace(/&/g, "and")
    .replace(/\+/g, "plus")
    .replace(/%/g, "percent")
    .replace(/@/g, "at")
    .replace(/\$/g, "dollar")
    // Replace whitespace and punctuation with single hyphens
    .replace(/[\s\-_]+/g, "-")
    .replace(/[^\w\-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");

  return `library/${dateStr}-${cleanedTitle}.${extension.toLowerCase()}`;
}

/**
 * Generate standardized storage path for video files
 * Format: videos/YYYYMMDDHHMMSS-{cleaned-filename}
 */
export function generateVideoStoragePath(filename: string): string {
  const now = new Date();
  const dateStr = now.toISOString().slice(0, 19).replace(/[-:T]/g, "").slice(0, 14);

  const nameParts = filename.split(".");
  const extension = nameParts.pop()?.toLowerCase() || "mp4";
  const baseName = nameParts
    .join(".")
    .toLowerCase()
    .trim()
    .replace(/[\s\-_]+/g, "-")
    .replace(/[^\w\-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");

  return `videos/${dateStr}-${baseName}.${extension}`;
}

/**
 * Generate standardized storage path for video thumbnails
 * Format: videos/thumbnails/YYYYMMDDHHMMSS-{cleaned-filename}
 */
export function generateVideoThumbnailStoragePath(filename: string): string {
  const now = new Date();
  const dateStr = now.toISOString().slice(0, 19).replace(/[-:T]/g, "").slice(0, 14);

  const nameParts = filename.split(".");
  const extension = nameParts.pop()?.toLowerCase() || "jpg";
  const baseName = nameParts
    .join(".")
    .toLowerCase()
    .trim()
    .replace(/[\s\-_]+/g, "-")
    .replace(/[^\w\-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");

  return `videos/thumbnails/${dateStr}-${baseName}.${extension}`;
}

/**
 * Generate standardized storage path for SVG asset files
 * Format: svg/YYYYMMDDHHMMSS-{cleaned-title}.svg
 */
export function generateSvgStoragePath(title: string): string {
  const now = new Date();
  const dateStr = now.toISOString().slice(0, 19).replace(/[-:T]/g, "").slice(0, 14);

  const cleanedTitle = title
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/\+/g, "plus")
    .replace(/%/g, "percent")
    .replace(/@/g, "at")
    .replace(/\$/g, "dollar")
    .replace(/[\s\-_]+/g, "-")
    .replace(/[^\w\-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");

  return `svg/${dateStr}-${cleanedTitle}.svg`;
}

/**
 * Copy an object within R2 storage
 */
export async function copyR2Object(
  sourceKey: string,
  destinationKey: string,
  sourceBucket?: string,
  destinationBucket?: string
): Promise<void> {
  try {
    const config = getR2Config();
    const r2Client = createR2Client();

    const srcBucket = sourceBucket || config.defaultBucket;
    const destBucket = destinationBucket || config.defaultBucket;

    const command = new CopyObjectCommand({
      Bucket: destBucket,
      CopySource: `${srcBucket}/${sourceKey}`,
      Key: destinationKey,
    });

    await r2Client.send(command);
  } catch (error) {
    throw new Error(`Failed to copy R2 object: ${error}`);
  }
}

/**
 * Move an object within R2 storage (copy then delete)
 */
export async function moveR2Object(
  sourceKey: string,
  destinationKey: string,
  bucket?: string
): Promise<void> {
  try {
    // First copy the object
    await copyR2Object(sourceKey, destinationKey, bucket, bucket);

    // Then delete the original
    await deleteFromR2(sourceKey, bucket);
  } catch (error) {
    throw new Error(`Failed to move R2 object: ${error}`);
  }
}

/**
 * Move multiple objects with a common prefix (folder rename)
 */
export async function moveR2Folder(
  sourcePrefix: string,
  destinationPrefix: string,
  bucket?: string
): Promise<{ moved: number; errors: string[] }> {
  try {
    const config = getR2Config();
    const bucketName = bucket || config.defaultBucket;

    // List all objects with the source prefix
    const listResult = await listR2Files({
      prefix: sourcePrefix,
      maxKeys: 1000,
      bucket: bucketName,
    });

    const results = {
      moved: 0,
      errors: [] as string[],
    };

    // Move each file
    for (const file of listResult.files) {
      try {
        // Calculate new key by replacing the prefix
        const newKey = file.key.replace(sourcePrefix, destinationPrefix);
        await moveR2Object(file.key, newKey, bucketName);
        results.moved++;
      } catch (error) {
        const errorMsg = `Failed to move ${file.key}: ${error}`;
        results.errors.push(errorMsg);
      }
    }

    return results;
  } catch (error) {
    throw new Error(`Failed to move R2 folder: ${error}`);
  }
}

/**
 * Get the total size of a bucket by listing all objects and summing their sizes
 */
export async function getBucketSize(
  bucketName?: string
): Promise<{ totalSize: number; objectCount: number }> {
  try {
    const config = getR2Config();
    const r2Client = createR2Client();
    const targetBucket = bucketName || config.defaultBucket;

    let totalSize = 0;
    let objectCount = 0;
    let continuationToken: string | undefined;

    do {
      const command = new ListObjectsV2Command({
        Bucket: targetBucket,
        MaxKeys: 1000,
        ContinuationToken: continuationToken,
      });

      const response = await r2Client.send(command);

      if (response.Contents) {
        for (const object of response.Contents) {
          totalSize += object.Size || 0;
          objectCount++;
        }
      }

      continuationToken = response.NextContinuationToken;
    } while (continuationToken);

    return { totalSize, objectCount };
  } catch (error) {
    log.error(`Failed to get bucket size for ${bucketName}:`, error);
    throw new Error(`Failed to get bucket size: ${error}`);
  }
}

const r2Storage = {
  upload: uploadToR2,
  delete: deleteFromR2,
  bulkDelete: bulkDeleteFromR2,
  getFileInfo: getR2FileInfo,
  getFileContent: getFileContent,
  getPublicUrl: getR2PublicUrl,
  extractKeyFromUrl: extractR2KeyFromUrl,
  listFiles: listR2Files,
  generateImagePath: generateImageStoragePath,
  generateDataPath: generateDataStoragePath,
  generateAudioPath: generateAudioStoragePath,
  generateVideoPath: generateVideoStoragePath,
  generateVideoThumbnailPath: generateVideoThumbnailStoragePath,
  generateSvgPath: generateSvgStoragePath,
  copyObject: copyR2Object,
  moveObject: moveR2Object,
  moveFolder: moveR2Folder,
  getBucketSize: getBucketSize,
};

export default r2Storage;
