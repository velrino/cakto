# Cakto MCP

<table align="center">
  <tr>
    <th width="50%"><a href="https://github.com/user-attachments/assets/ff6e3be2-ce2c-483a-be51-620711c62e82">Cube</a></th>
    <th width="50%"><a href="https://github.com/user-attachments/assets/a850ec32-7e27-4618-bcbc-68839f53aefe">Globe</a></th>
  </tr>
  <tr>
    <td align="center"><video src="https://github.com/user-attachments/assets/ff6e3be2-ce2c-483a-be51-620711c62e82" width="100%" controls muted playsinline></video></td>
    <td align="center"><video src="https://github.com/user-attachments/assets/a850ec32-7e27-4618-bcbc-68839f53aefe" width="100%" controls muted playsinline></video></td>
  </tr>
</table>

[Live demo](https://velrino.github.io/cakto/) · [Globe](https://velrino.github.io/cakto/globe/?lang=en) · [Cube](https://velrino.github.io/cakto/cube/?lang=en)

This is a personal exercise in designing two ways to introduce the same product. I built a rotating globe with sample sales and a scroll-driven cube with three chapters. Both lead to the same instructions for connecting an AI client to Cakto MCP.

This independent prototype uses illustrative data. It does not access a Cakto account or process payments.

## How I organized the project

I kept the Next.js routes thin and grouped the React code by responsibility under `frontend/mcp`.

- `app/` maps URLs to the two experiences and provides the shared layout and theme.
- `modules/home/` groups both versions of the home page.
- `modules/home/shared/` composes the layout, navigation, experience picker and connection dialog once. Each version supplies its own hero and integrations section.
- `modules/home/globe/` owns the globe, interactive sales examples and prompts.
- `modules/home/cube/` owns the cube, landscape and scroll animation.
- `modules/mcp/` holds the connection dialog, client configuration, FAQ and footer. Both experiences use the same setup instructions.
- `shared/` handles language and theme. `components/ui/` contains the shadcn/ui primitives styled with Tailwind CSS.

Each experience exports a `HomeRoot` through its module entry point. I use `sections/` to compose the page, `ui/` for individual components, `features/` for interactions and Three.js rendering, and `data/` for copy and examples. The MCP module keeps client settings in `configs/` and converts them into client-specific setup instructions in `adapters/`.

## Run locally

Use Node.js 22 and npm.

```sh
cd frontend/mcp
npm ci
npm run dev -- --port 3042
```

Open [localhost:3042](http://localhost:3042/). The first visit offers a choice between `/globe` and `/cube`. The browser remembers the selection. Use the header to switch experiences or add `?lang=en` to view either page in English. Portuguese is the default.

## Verify the static site

From `frontend/mcp`, run the same checks as the Pages workflow. The browser tests use an installed Google Chrome and read the static export directly.

```sh
export NEXT_PUBLIC_BASE_PATH=/cakto
npm run lint
npm run typecheck
npm run build
npm test
```
