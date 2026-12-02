import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, ".env") });

console.log("Loaded backend/.env path:", path.join(__dirname, ".env"));
console.log("MONGO_URI=", process.env.MONGO_URI || "<not set>");
import "dotenv/config";
console.log("MONGO_URI=", process.env.MONGO_URI || "<not set>");
