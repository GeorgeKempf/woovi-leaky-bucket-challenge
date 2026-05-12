import { Context, Next } from "koa";
import { getUserByBearerToken } from "../auth";

export async function authMiddleware(ctx: Context, next: Next) {
  const user = getUserByBearerToken(ctx.headers.authorization);

  if (!user) {
    ctx.status = 401;
    ctx.body = {
      message: "Token inválido ou não informado"
    };
    return;
  }

  ctx.state.user = user;

  await next();
}