# Game Center

Cinco jogos de roda para jogar com um só celular:

- **Imagem e Ação:** desenho e mímica em equipes, com 400 cartas.
- **Espião:** todos sabem o local secreto, menos um. São 100 locais.
- **Vítima, Detetive ou Ladrão:** papéis secretos e piscadas.
- **Quem Sou Eu?:** celular na testa e dicas da equipe. Incline para marcar acerto ou pular. São 180 palavras.
- **Batata Quente:** um tema, um pavio secreto e o celular passando de mão em mão. São 100 temas.

É um PWA em Next.js, sem backend nem banco de dados. Instala no celular e funciona sem internet depois da primeira abertura. O progresso fica salvo no próprio aparelho.

## Rodar no computador

Requer Node.js 22.18 ou mais novo e pnpm.

```bash
pnpm install
pnpm dev
```

O modo offline só funciona na versão de produção: `pnpm build` e depois `pnpm start`. Para usar outra porta, rode `PORT=3001 pnpm start`.

## Publicar no Railway

1. Envie esta pasta para um repositório no GitHub.
2. No Railway, crie um projeto a partir desse repositório. O `railway.json` já define build e start, e nenhuma variável é necessária.
3. Em **Settings > Networking**, gere um domínio. Ele já vem com HTTPS, exigido para instalar o app.

## Instalar no celular

- **Android (Chrome):** abra o site e toque em **Instalar**.
- **iPhone (Safari):** toque em **Compartilhar** e depois em **Adicionar à Tela de Início**.

Abra o app uma vez com internet antes de usar offline.

## Editar o conteúdo

| O quê | Onde |
|---|---|
| Cartas | `src/game/data/imagem-e-acao.ts` |
| Locais e papéis | `src/game/data/espiao.ts` |
| Palavras do Quem Sou Eu? | `src/game/data/quem-sou-eu.ts` |
| Temas da Batata Quente | `src/game/data/batata-quente.ts` |
| Manuais | `src/game/manuals.ts` |
| Nomes e cores dos jogos | `src/game/games.ts` |

`pnpm test` confere quantidades, repetições e regras. Se mudar o total de cartas ou locais, atualize os números em `test/games.test.ts`.
