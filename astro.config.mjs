import sitemap from "@astrojs/sitemap";
import vercel from "@astrojs/vercel";
import { defineConfig } from "astro/config";
import ia from "./ia.mjs";

// Endereço usado no Google, no sitemap e na prévia de links.
// Na Vercel ele vem sozinho (VERCEL_PROJECT_PRODUCTION_URL) e acompanha o domínio principal do projeto.
// Para fixar na mão, crie a variável SITE_URL, por exemplo https://seudominio.com.br
const daVercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = process.env.SITE_URL || (daVercel ? `https://${daVercel}` : "http://localhost:4321");

export default defineConfig({ site, integrations: [sitemap(), ia()], adapter: vercel({ maxDuration: 20 }) });
