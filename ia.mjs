// Liga a página sob medida à IA quando existe GROQ_API_KEY: no .env, no computador, ou nas variáveis da Vercel.
// Sem a chave na hora do build, a página continua montada por regras e nada sai do navegador.
import { loadEnv } from "vite";

export default function ia() {
  return {
    name: "ia",
    hooks: {
      "astro:config:setup": ({ command, updateConfig, addWatchFile, config, logger }) => {
        const modo = command === "dev" ? "development" : "production";
        const chave = loadEnv(modo, process.cwd(), "GROQ_").GROQ_API_KEY?.trim();
        if (command === "dev") addWatchFile(new URL(".env", config.root));
        if (!chave) return;
        logger.info("página sob medida ligada à Groq");
        // Só o caminho da rota vai para o navegador, nunca a chave
        updateConfig({ vite: { define: { "import.meta.env.PUBLIC_ADE_ENDPOINT": JSON.stringify("/api/ade") } } });
      },
    },
  };
}
