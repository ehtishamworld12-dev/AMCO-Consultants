import { randomBytes } from "node:crypto";
import { access, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = fileURLToPath(new URL("../", import.meta.url));
const envFile = path.join(projectRoot, ".env");
try {
  await access(envFile);
  throw new Error(".env already exists. Keep your current owner credentials; do not overwrite them.");
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}

const username = process.env.OWNER_USERNAME || "contact@charteredaccountant.pk";
const password = randomBytes(24).toString("base64url");
const sessionSecret = randomBytes(48).toString("base64url");
const contents = [
  `OWNER_USERNAME=${username}`,
  `OWNER_PASSWORD=${password}`,
  `SESSION_SECRET=${sessionSecret}`,
  "",
].join("\n");
await writeFile(envFile, contents, { encoding: "utf8", flag: "wx", mode: 0o600 });
console.log("Owner account created. Save this password somewhere private; it will not be shown again.");
console.log(`Username: ${username}`);
console.log(`Password: ${password}`);
console.log("Run npm run dev:api and npm run dev in separate terminals to use the local owner dashboard.");
