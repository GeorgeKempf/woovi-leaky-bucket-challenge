import Koa from "koa";
import Router from "@koa/router";
import bodyParser from "koa-bodyparser";
import { yoga } from "./graphql";
import pixRoutes from "./routes/pix.routes";
import { authMiddleware } from "./middlewares/auth.middleware";

const app = new Koa();
const router = new Router();

router.get("/health", (ctx) => {
  ctx.body = {
    status: "ok",
    message: "Woovi Leaky Bucket API is running"
  };
});

router.get("/me", authMiddleware, (ctx) => {
  const user = ctx.state.user;

  ctx.body = {
    id: user.id,
    name: user.name,
    tokens: user.bucket.tokens
  };
});

app.use(bodyParser());

app.use(async (ctx, next) => {
  if (ctx.path === "/graphql") {
    const response = await yoga.fetch(
      new Request(`http://localhost:3000/graphql`, {
        method: ctx.method,
        headers: ctx.headers as HeadersInit,
        body:
          ctx.method !== "GET" && ctx.method !== "HEAD"
            ? JSON.stringify(ctx.request.body)
            : undefined
      })
    );

    ctx.status = response.status;

    response.headers.forEach((value, key) => {
      ctx.set(key, value);
    });

    ctx.body = await response.text();
    return;
  }

  await next();
});

app.use(router.routes());
app.use(router.allowedMethods());
app.use(pixRoutes.routes());
app.use(pixRoutes.allowedMethods());

export default app;