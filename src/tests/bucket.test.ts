import {
  consumeToken,
  refillTokens
} from "../services/bucket.service";

describe("Leaky Bucket", () => {
  it("should consume one token", () => {
    const user = {
      id: 1,
      name: "George",
      bearerToken: "token-george",
      bucket: {
        tokens: 10,
        maxTokens: 10,
        lastRefill: Date.now()
      }
    };

    consumeToken(user);

    expect(user.bucket.tokens).toBe(9);
  });
});

it("should refill one token after one hour", () => {
  const oneHourAgo = Date.now() - (60 * 60 * 1000);

  const user = {
    id: 1,
    name: "George",
    bearerToken: "token-george",
    bucket: {
      tokens: 5,
      maxTokens: 10,
      lastRefill: oneHourAgo
    }
  };

  refillTokens(user);

  expect(user.bucket.tokens).toBe(6);
});