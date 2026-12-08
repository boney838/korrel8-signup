import "server-only";
import { createHash } from "node:crypto";
import { clerkClient, type User } from "@clerk/nextjs/server";

// Unambiguous characters only (no 0/O, 1/I/L), so codes are easy to read aloud.
const ALPHABET = "23456789abcdefghjkmnpqrstuvwxyz";
const CODE_LENGTH = 8;

/**
 * A short code derived from the Clerk user ID. It is deterministic, so two
 * simultaneous first visits produce the same code and never conflict.
 */
function codeForUserId(userId: string): string {
  const bytes = createHash("sha256").update(userId).digest();
  let code = "";
  for (let i = 0; i < CODE_LENGTH; i++) {
    code += ALPHABET[bytes[i] % ALPHABET.length];
  }
  return code;
}

/**
 * Returns the user's link code, saving it to their Clerk public metadata the
 * first time so it is visible in the Clerk dashboard and readable elsewhere.
 */
export async function getOrCreateLinkCode(user: User): Promise<string> {
  const existing = user.publicMetadata?.linkCode;
  if (typeof existing === "string" && existing) return existing;

  const code = codeForUserId(user.id);
  const client = await clerkClient();
  await client.users.updateUserMetadata(user.id, {
    publicMetadata: { linkCode: code },
  });
  return code;
}

/** Builds the full shareable URL. The code is appended to LINK_BASE_URL. */
export function buildUserLink(code: string): string {
  const base = process.env.LINK_BASE_URL || "https://korrel8.ai/?ref=";
  return `${base}${code}`;
}
