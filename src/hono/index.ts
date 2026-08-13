import { Hono } from "hono";
import { except } from "hono/combine";
import { etag } from "hono/etag";
import { logger } from "hono/logger";
import { poweredBy } from "hono/powered-by";
import { trimTrailingSlash } from "hono/trailing-slash";

const app = new Hono()
  .basePath("/api")
  .use(logger())
  .use(trimTrailingSlash())
  .use(
    except(
      (c) =>
        c.req.path
          .split("/")
          .filter((segment) => segment !== "")
          .includes("stream"),
      etag(),
    ),
  )
  .use(poweredBy())
  .get("/hello", (c) => {
    return c.json({
      world: "qwik+Hono",
      time: Math.floor((new Date()).getTime() / 1000 / 30) * 30,
    });
  });

export default app;
export type AppType = typeof app;
