import { users } from "./users";

export function getUserByBearerToken(authorization?: string) {
  if (!authorization) {
    return null;
  }

  const token = authorization.replace("Bearer ", "");

  const user = users.find((user) => user.bearerToken === token);

  return user || null;
}