import { createCipheriv, createHash, randomBytes } from "node:crypto";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { sha256 } from "@noble/hashes/sha256";

export function issueToken(userId: string, secret: string): string {
  return jwt.sign({ sub: userId }, secret, { algorithm: "HS256", expiresIn: "1h" });
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export function encrypt(key: Buffer, plaintext: Buffer): Buffer {
  const iv = randomBytes(16);
  const cipher = createCipheriv("aes-256-cbc", key, iv);
  return Buffer.concat([iv, cipher.update(plaintext), cipher.final()]);
}

export function legacyFingerprint(data: Buffer): string {
  return createHash("md5").update(data).digest("hex");
}

export function digest(data: Uint8Array): Uint8Array {
  return sha256(data);
}
