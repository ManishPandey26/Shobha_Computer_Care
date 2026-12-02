import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// Ensure .env is loaded even if this module is imported before server-level dotenv
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// load backend/.env if env vars for cloudinary are missing
if (!process.env.CLOUDINARY_API_KEY) {
  dotenv.config({ path: path.join(__dirname, "..", ".env") });
}

const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } =
  process.env;

cloudinary.config({
  cloud_name: CLOUDINARY_CLOUD_NAME,
  api_key: CLOUDINARY_API_KEY,
  api_secret: CLOUDINARY_API_SECRET,
});

export default cloudinary;
