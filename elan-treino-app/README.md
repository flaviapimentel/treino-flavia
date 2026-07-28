# Élan · Treino da Flavia

Aplicativo pessoal de treino desenvolvido em React + Vite.

## O que já existe

- Home com próximo treino, visão geral e metas
- Quatro treinos completos
- Registro de carga, repetições e conclusão de séries
- Cronômetro de descanso por série
- Histórico em linha do tempo
- Evolução corporal
- Dados salvos no navegador (`localStorage`)
- Layout responsivo para iPhone
- Manifesto PWA
- Publicação automática no GitHub Pages

## Como publicar

1. Crie um repositório novo no GitHub.
2. Envie **todos os arquivos e pastas deste projeto**.
3. Confirme que a branch principal se chama `main`.
4. No repositório, abra **Settings → Pages**.
5. Em **Source**, escolha **GitHub Actions**.
6. Faça um novo commit ou execute manualmente o workflow **Deploy GitHub Pages**.
7. Aguarde o link aparecer na tela de Pages.

## Rodar no computador

```bash
npm install
npm run dev
```

Para gerar a versão final:

```bash
npm run build
```

## Instalar no iPhone

Depois da publicação:

1. Abra o endereço no Safari.
2. Toque em **Compartilhar**.
3. Escolha **Adicionar à Tela de Início**.

## Dados

Nesta versão, os dados ficam somente no navegador do aparelho. Limpar os dados do Safari pode apagar o histórico. Uma futura versão poderá incluir exportação e sincronização.
