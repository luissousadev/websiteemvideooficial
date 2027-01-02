# websiteoficial

Site pessoal de Luis Sousa, feito com [Astro](https://astro.build/). Totalmente estático.

## Rodar

Precisa do Node 22.23.4 ou mais novo da linha 22, ou do Node 24.

```sh
npm install
npm run dev      # abre em http://localhost:4321
npm run check    # verifica os tipos
npm run build    # gera o site em dist/
npm run preview  # mostra o site como vai ao ar
```

## Onde mexer

| Para mudar | Arquivo |
| --- | --- |
| Textos, contatos, serviços, projetos, depoimentos, linha do tempo | `src/content/site.ts` |
| O que o assistente responde | `src/content/conversa.ts` |
| Palavras que o assistente reconhece | `src/scripts/entender.ts` |
| Cores e fontes | `src/styles/base.css` |
| Fotos e logos | `src/assets/` |
| Imagem mostrada ao compartilhar o link | `public/og.jpg` |

### Experiência adaptativa (ADE)

O site tem três formas de ver o mesmo conteúdo: o site completo, as jornadas por perfil (`/perfis`) e a página sob medida (`/sob-medida`).

| Para mudar | Arquivo |
| --- | --- |
| Perfis: textos, dúvidas, seções e chamada | `src/ade/personas.ts` |
| Temas que a página sob medida reconhece | `src/ade/regras.ts` |
| Apresentação em 5W2H: formato, limites e textos de reserva | `src/ade/proposta.ts` |
| Horas de cada porte, usadas no preço médio | `src/ade/orcamento.ts` |
| Instruções da IA | `src/ade/modelo.ts` |
| Componentes permitidos e validação | `src/ade/contrato.ts` |
| Códigos, públicos e data de revisão do conteúdo | `src/ade/catalogo.ts` |
| Ligação com um modelo de IA | `src/ade/orquestrar.ts` |

Sem uma chave de IA, a página sob medida é montada por regras, no navegador.

Para usar a IA, crie uma chave em [console.groq.com/keys](https://console.groq.com/keys):

- **No computador:** copie `.env.example` para `.env`, preencha `GROQ_API_KEY` e rode `npm run dev`.
- **No site publicado:** crie a variável `GROQ_API_KEY` no projeto da Vercel e publique de novo. Para desligar a IA, apague a variável e publique de novo.

A chave nunca vai para o navegador nem para o GitHub. Se a IA falhar, demorar ou passar do limite, as regras assumem, e o motivo aparece no terminal ou nos registros da Vercel. A rota fica em `src/pages/api/ade.ts`, e o pedido à IA, em `src/ade/modelo.ts`.

### Rascunhos

Em `site.ts`, itens com `rascunho: true` aparecem no `npm run dev`, mas não vão ao ar. Preencha o texto e apague essa linha para publicar. Sem depoimentos publicados, a seção e o item do menu somem.

## Publicar na Vercel

1. Suba esta pasta para um repositório no GitHub.
2. Na Vercel, importe o repositório. O Astro é detectado sozinho; não precisa mudar nada.
3. Em Settings > Domains do projeto, adicione o domínio e siga as instruções de DNS.
4. Faça um novo deploy depois de vincular o domínio, para o sitemap e a prévia de links usarem o endereço certo.

Para fixar o endereço na mão, crie a variável de ambiente `SITE_URL` (ex.: `https://seudominio.com.br`).

## Pendências

- O assistente é simulado por palavras-chave. Para ligar uma IA, troque `entender()` por uma chamada a um endpoint no servidor. A chave da API nunca deve ir para o navegador.
- As imagens foram recortadas da tela do Figma. Vale trocar pelos originais em `src/assets/`, com os mesmos nomes.

Ícones: [Font Awesome Free](https://fontawesome.com/license/free), licença CC BY 4.0.
