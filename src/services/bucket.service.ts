import { User } from "../users";

const ONE_HOUR_IN_MS = 60 * 60 * 1000;

export function refillTokens(user: User) {
  const now = Date.now();

  const hoursPassed = Math.floor(
    (now - user.bucket.lastRefill) / ONE_HOUR_IN_MS
  );

  if (hoursPassed > 0) {
    user.bucket.tokens = Math.min(
      user.bucket.tokens + hoursPassed,
      user.bucket.maxTokens
    );

    user.bucket.lastRefill = now;
  }
}

export function canMakeRequest(user: User) {
  refillTokens(user);

  return user.bucket.tokens > 0;
}

export function consumeToken(user: User) {
  user.bucket.tokens = Math.max(user.bucket.tokens - 1, 0);
}