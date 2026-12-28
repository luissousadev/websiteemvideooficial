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
