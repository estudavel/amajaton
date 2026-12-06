# Amajaton

Site institucional e catálogo de jeans feminino no atacado. A seleção de modelos monta uma mensagem para o WhatsApp da fábrica.

```sh
npm ci
npm run dev
npm run build
```

O build da Netlify está definido em `netlify.toml`. O arquivo `public/_redirects` permite abrir diretamente as rotas do catálogo e da página Sobre.

```sh
npx playwright install chromium
npm test
npm run test:production
```

Execute o build antes dos testes de produção. Para gerar a versão autônoma, use `npm run build:portable`.

Consulte [a proposta de identidade visual](DESIGN-DNA.md) e [o contexto do projeto](PROJECT-CONTEXT.md).
