import { put } from "@vercel/blob";

const types: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

export const imageError =
  "حداکثر ۳ عکس (jpg، png یا webp) و حجم عکس‌های جدید تا ۳.۵ مگابایت";

export function getFiles(formData: FormData) {
  return formData
    .getAll("images")
    .filter((f): f is File => f instanceof File && f.size > 0);
}

export function validFiles(files: File[], kept = 0) {
  const size = files.reduce((sum, f) => sum + f.size, 0);
  return (
    files.length + kept <= 3 &&
    size <= 3.5 * 1024 * 1024 &&
    files.every((f) => types[f.type])
  );
}

export async function uploadImages(files: File[]) {
  const blobs = await Promise.all(
    files.map((f) =>
      put(`listings/${crypto.randomUUID()}.${types[f.type]}`, f, {
        access: "public",
      }),
    ),
  );
  return blobs.map((b) => b.url);
}
