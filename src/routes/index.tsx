import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ganesh | Full Stack Developer 2026" },
      { name: "description", content: "Portfolio of Ganesh — Full Stack Developer." },
    ],
  }),
  component: Index,
});

function Index() {
  useEffect(() => {
    window.location.replace("/api/public/portfolio");
  }, []);
  return null;
}
