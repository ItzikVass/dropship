import { v2 as cloudinary } from "cloudinary";
cloudinary.config({ secure: true }); // CLOUDINARY_URL from env
export async function uploadBase64Image(dataUrl: string) {
  const res = await cloudinary.uploader.upload(dataUrl, { folder: "dropship" });
  return res.secure_url as string;
}
