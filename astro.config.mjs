import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import iaLocal from "./ia-local.mjs";

// Endereço usado no Google, no sitemap e na prévia de links.
// Na Vercel ele vem sozinho (VERCEL_PROJECT_PRODUCTION_URL) e acompanha o domínio principal do projeto.
// Para fixar na mão, crie a variável SITE_URL, por exemplo https://seudominio.com.br
const daVercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = process.env.SITE_URL || (daVercel ? `https://${daVercel}` : "http://localhost:4321");

export default defineConfig({ site, integrations: [sitemap(), iaLocal()] });
