import { Context } from "koa";
import { canMakeRequest, consumeToken } from "../services/bucket.service";

export function queryPixKey(ctx: Context) {
  const user = ctx.state.user;

  if (!canMakeRequest(user)) {
    ctx.status = 429;
    ctx.body = {
      message: "Limite de consultas atingido. Aguarde a reposição de tokens.",
      tokensLeft: user.bucket.tokens
    };
    return;
  }

  const body = ctx.request.body as {
    pixKey?: string;
  };

  const pixKey = body.pixKey;

  if (!pixKey) {
    ctx.status = 400;
    ctx.body = {
      message: "A chave Pix é obrigatória"
    };
    return;
  }

  const pixKeyExists = pixKey === "teste@pix.com";

  if (!pixKeyExists) {
    consumeToken(user);

    ctx.status = 404;
    ctx.body = {
      message: "Chave Pix não encontrada. 1 token foi consumido.",
      tokensLeft: user.bucket.tokens
    };
    return;
  }

  ctx.body = {
    message: "Chave Pix encontrada com sucesso",
    pixKey,
    owner: "Usuário Teste",
    tokensLeft: user.bucket.tokens
  };
}

export function getBucketStatus(ctx: Context) {
  const user = ctx.state.user;

  ctx.body = {
    user: user.name,
    tokens: user.bucket.tokens,
    maxTokens: user.bucket.maxTokens,
    lastRefill: new Date(user.bucket.lastRefill).toISOString()
  };
}