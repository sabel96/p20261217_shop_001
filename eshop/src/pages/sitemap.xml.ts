import { base } from "../catalogo";
import { demo, piezas, categorias, ruta, categoria } from "../catalogo";
import type { APIRoute } from "astro";
export const GET: APIRoute = ({ site }) => {
  if (!demo && site?.hostname === "example.invalid")
    throw Error("Define SITE_URL antes de publicar");
  const urls = demo
    ? []
    : [base, ...categorias.map((c) => categoria(c.slug)), ...piezas.map(ruta)];
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      urls
        .map((u) => "<url><loc>" + new URL(u, site) + "</loc></url>")
        .join("") +
      "</urlset>",
    { headers: { "Content-Type": "application/xml" } },
  );
};
