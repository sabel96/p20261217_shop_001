import { defineConfig } from "astro/config";
const [owner,repo] = (process.env.GITHUB_REPOSITORY || "").split("/");
const host = owner ? owner.toLowerCase()+".github.io" : "";
export default defineConfig({
  site: process.env.SITE_URL || (host ? "https://"+host : "https://example.invalid"),
  base: process.env.BASE_PATH || (repo && repo.toLowerCase() !== host ? "/"+repo : "/"),
  build: { assets: "recursos" },
  trailingSlash: "always",
});
