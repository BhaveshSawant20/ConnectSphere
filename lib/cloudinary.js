import cloudinary from "cloudinary";

// Configure Cloudinary
cloudinary.v2.config({
  cloud_name: "divcqpavt",
  api_key: "989216247182924",
  api_secret: "f01UKQB7mPEkjzwBgZaUolpL5kA",
});

export const cld = globalThis.cloudinary || cloudinary;

if (process.env.NODE_ENV !== "production") globalThis.cloudinary = cld;