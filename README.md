# Tikxel UI Website (`tikxel.github.io/ui`)

Official documentation, interactive 95-component explorer, Skyline & WebView simulator, and public registry CDN for **[Tikxel](https://github.com/tikxel/tikxel)**.

- Live Website (English): <https://tikxel.github.io/ui>
- 中文文档: <https://tikxel.github.io/ui/zh/>
- Public Registry Index: <https://tikxel.github.io/ui/r/index.json>
- AI Catalog: <https://tikxel.github.io/ui/r/catalog.json>
- LLM Docs: <https://tikxel.github.io/ui/llms.txt> & <https://tikxel.github.io/ui/llms-full.txt>
- Component Library & CLI Repository: <https://github.com/tikxel/tikxel>

## Development

```bash
pnpm install
pnpm sync:registry   # Sync r/*.json, schema.json, catalog.json, llms*.txt from ../tikxel
pnpm dev             # Local dev server at http://localhost:3000/ui
pnpm typecheck       # TypeScript verification
pnpm build           # Static export into out/ for GitHub Pages
```

## License

MIT © 2026 Tikxel
