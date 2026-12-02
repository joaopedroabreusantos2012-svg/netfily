# numbsidex — portfólio

Site de página única em português, com React, Vite, TypeScript, Tailwind CSS, Lucide e Framer Motion. A identidade visual e as ilustrações SVG foram criadas para este projeto, inspiradas na referência enviada. As imagens são ilustrações, não capturas reais da Ruptura MC.

## Rodar localmente

Requer Node.js 20 ou superior (Netlify configurado para 22).

```sh
npm install
npm run dev
```

Para gerar e testar a versão de produção:

```sh
npm run build
npm run preview
```

## Publicar na Netlify

1. Extraia o ZIP.
2. Envie os arquivos do projeto a um repositório GitHub (package.json deve estar na raiz).
3. No painel da Netlify, importe esse repositório como novo projeto.
4. O arquivo `netlify.toml` configura automaticamente `npm run build`, diretório `dist` e Node 22.
5. Faça o deploy. A Netlify instalará as dependências durante o processo.

Alternativa manual: depois de `npm install` e `npm run build`, envie **somente a pasta dist** ao Netlify Drop. Não envie o código-fonte bruto ao Drop. A página `404.html` é servida pela Netlify para endereços inexistentes. O site usa navegação por âncoras, portanto não requer redirecionamento universal.

## Personalizar

- `src/data.ts`: nome, textos, habilidades, projetos, imagens, tecnologias, redes e e-mail. Use URLs HTTPS completas nas redes, e endereço de e-mail simples ou `mailto:`. Enquanto vazios, os contatos são identificados como não configurados e não viram links falsos. O botão de cada projeto abre detalhes; para incluir link externo, preencha `url`.
- `public/images/`: ilustrações SVG substituíveis por imagens reais. Atualize os caminhos no arquivo de dados.
- `src/App.tsx`: textos das seções, estrutura e navegação.
- `src/styles.css`: cores, tipografia, espaçamentos, animações e responsividade.
- `public/favicon.svg`: ícone do navegador.
- `public/404.html`: página de erro.
- `index.html`: título, descrição e metadados SEO. Após obter o endereço definitivo, adicione a URL canônica e metadados de compartilhamento com URLs absolutas.

## Verificação

O ambiente de criação não tinha acesso ao registro npm, portanto não foi possível instalar as dependências ou executar o build completo. O projeto deve ser validado com os comandos acima em um ambiente conectado. Não há lockfile nem pasta dist incluídos.
