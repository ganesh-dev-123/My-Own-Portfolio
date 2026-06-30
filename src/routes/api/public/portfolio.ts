import { createFileRoute } from "@tanstack/react-router";
import portfolioHtml from "../../../portfolio-content.html?raw";

export const Route = createFileRoute("/api/public/portfolio")({
  server: {
    handlers: {
      GET: () =>
        new Response(portfolioHtml, {
          headers: { "content-type": "text/html; charset=utf-8" },
        }),
    },
  },
});
