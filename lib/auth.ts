export const AUTH_COOKIE_NAME = "aris_portfolio_access";
export const ADMIN_LOG_COOKIE_NAME = "aris_admin_log_access";

const TOKEN_SALT = "aris-portfolio-access-v1";
const ADMIN_SALT = "aris-admin-log-access-v1";

export function isComingSoonEnabled(): boolean {
  return process.env.COMING_SOON_ENABLED !== "false";
}

function getExpectedPassword(): string {
  return process.env.PORTFOLIO_PASSWORD || "aris2026";
}

function getExpectedAdminPassword(): string {
  return process.env.ADMIN_LOG_PASSWORD || process.env.PORTFOLIO_PASSWORD || "aris2026";
}

async function sha256Hex(value: string): Promise<string> {
  const data = new TextEncoder().encode(value);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

export async function getExpectedAccessToken(): Promise<string> {
  return sha256Hex(`${TOKEN_SALT}:${getExpectedPassword()}`);
}

export async function verifyPortfolioPassword(input: string): Promise<boolean> {
  const inputHash = await sha256Hex(`${TOKEN_SALT}:${input}`);
  const expectedHash = await getExpectedAccessToken();
  return timingSafeEqual(inputHash, expectedHash);
}

export async function isValidAccessCookie(cookieValue: string | undefined): Promise<boolean> {
  if (!cookieValue) return false;
  const expectedToken = await getExpectedAccessToken();
  return timingSafeEqual(cookieValue, expectedToken);
}

export async function getExpectedAdminLogToken(): Promise<string> {
  return sha256Hex(`${ADMIN_SALT}:${getExpectedAdminPassword()}`);
}

export async function verifyAdminLogPassword(input: string): Promise<boolean> {
  const inputHash = await sha256Hex(`${ADMIN_SALT}:${input}`);
  const expectedHash = await getExpectedAdminLogToken();
  return timingSafeEqual(inputHash, expectedHash);
}

export async function isValidAdminLogCookie(cookieValue: string | undefined): Promise<boolean> {
  if (!cookieValue) return false;
  const expectedToken = await getExpectedAdminLogToken();
  return timingSafeEqual(cookieValue, expectedToken);
}

export function sanitizeNextPath(nextPath: string | null | undefined): string {
  if (!nextPath || !nextPath.startsWith("/") || nextPath.startsWith("//")) {
    return "/";
  }
  if (nextPath === "/coming-soon" || nextPath.startsWith("/coming-soon?")) {
    return "/";
  }
  return nextPath;
}
