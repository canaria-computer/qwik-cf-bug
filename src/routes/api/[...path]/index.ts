import type { RequestHandler } from "@builder.io/qwik-city";
import honoApp from "~/hono";

export const onRequest: RequestHandler = async ({
  request,
  send,
  platform,
}) => {
  const response = await honoApp.fetch(request, platform.env);

  console.log("[qwik -> send]", {
    url: request.url,
    requestIfNoneMatch: request.headers.get("if-none-match"),
    status: response.status,
    bodyIsNull: response.body === null,
    bodyUsed: response.bodyUsed,
    etag: response.headers.get("etag"),
    cacheControl: response.headers.get("cache-control"),
  });

  send(response);
};
