import { demo } from "../catalogo";
import type { APIRoute } from "astro";
export const GET: APIRoute = ({ site }) =>
  new Response(
    "User-agent: *\nAllow: /\n" +
      (demo ? "" : "Sitemap: " + new URL("/sitemap.xml", site) + "\n"),
  );
