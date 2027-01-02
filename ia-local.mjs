// Liga a página sob medida à Groq, só no `npm run dev` e só se houver GROQ_API_KEY no arquivo .env.
// Não entra no build: no site publicado, a página continua montada por regras.
import { loadEnv } from "vite";

const ROTA = "/api/ade";
const MAX_BYTES = 10_000;
const POR_MINUTO = 10;

export default function iaLocal() {
  const env = loadEnv("development", process.cwd(), "GROQ_");
  const chave = env.GROQ_API_KEY?.trim();
  return {
    name: "ia-local",
    hooks: {
      "astro:config:setup": ({ command, updateConfig, addWatchFile, config }) => {
        if (command !== "dev") return;
        addWatchFile(new URL(".env", config.root));
        if (chave) updateConfig({ vite: { define: { "import.meta.env.PUBLIC_ADE_ENDPOINT": JSON.stringify(ROTA) } } });
      },
      "astro:server:setup": ({ server, logger }) => {
        if (!chave) return;
        logger.info("página sob medida ligada à Groq");
        let horas = [];
        server.middlewares.use(ROTA, async (req, res) => {
          const responder = (status, corpo = {}) => {
            res.writeHead(status, { "Content-Type": "application/json", "Cache-Control": "no-store" });
            res.end(JSON.stringify(corpo));
          };
          // Só a própria página pode gastar a chave
          if (req.method !== "POST" || req.headers["sec-fetch-site"] !== "same-origin") return responder(403);
          const agora = Date.now();
          horas = horas.filter((h) => agora - h < 60_000);
          if (horas.length >= POR_MINUTO) return responder(429);
          horas.push(agora);
          try {
            let corpo = "";
            for await (const parte of req) if ((corpo += parte).length > MAX_BYTES) return responder(413);
            const { lerFrases, pedirAoModelo } = await server.ssrLoadModule("/src/ade/modelo.ts");
            let frases = null;
            try {
              frases = lerFrases(JSON.parse(corpo));
            } catch {}
            if (!frases) return responder(400);
            const pagina = await pedirAoModelo(frases, chave, env.GROQ_MODEL?.trim() || undefined);
            responder(200, pagina === "duvida" ? { mode: "ask" } : pagina);
          } catch (e) {
            // Nunca escreve o texto do visitante nem a chave
            logger.warn(`IA: ${e?.constructor?.name === "ErroDoModelo" ? e.message : e?.name === "TimeoutError" ? "demorou demais." : "não foi possível falar com a Groq."}`);
            responder(502);
          }
        });
      },
    },
  };
}
