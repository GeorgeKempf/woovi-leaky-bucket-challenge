export type User = {
  id: number;
  name: string;
  bearerToken: string;
  bucket: {
    tokens: number;
    maxTokens: number;
    lastRefill: number;
  };
};

export const users: User[] = [
  {
    id: 1,
    name: "George",
    bearerToken: "token-george",
    bucket: {
      tokens: 10,
      maxTokens: 10,
      lastRefill: Date.now()
    }
  },
  {
    id: 2,
    name: "Michele",
    bearerToken: "token-michele",
    bucket: {
      tokens: 10,
      maxTokens: 10,
      lastRefill: Date.now()
    }
  }
];