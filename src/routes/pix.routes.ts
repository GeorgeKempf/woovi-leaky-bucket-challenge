import Router from "@koa/router";
import { authMiddleware } from "../middlewares/auth.middleware";
import { getBucketStatus, queryPixKey } from "../controllers/pix.controller";

const router = new Router();

router.post("/pix/query", authMiddleware, queryPixKey);
router.get("/bucket/status", authMiddleware, getBucketStatus);

export default router;