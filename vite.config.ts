import { resolve } from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { DECK_IDS, DECKS } from "./src/lib/drill";
import { LESSONS } from "./src/lib/lesson";

// Her bölüm ayrı bir HTML sayfasıdır: klasör -> [giriş dosyası, sekme başlığı]
const SECTIONS: Record<string, [string, string]> = {
  "": ["today", "Bugün"], study: ["study", "Kelime çalış"], words: ["words", "Kelimeler"], lesson: ["lesson", "Gramer"],
  drill: ["drill", "Kalıplar"], exam: ["exam", "Sınav"], settings: ["settings", "Ayarlar"],
};
// Bölümün içindeki sayfalar: adres -> sekme başlığı
const SUB: Record<string, string> = {
  ...Object.fromEntries(LESSONS.map((l) => [`lesson/${l.id}`, l.title])),
  "drill/hepsi": "Karışık kalıplar",
  ...Object.fromEntries(DECK_IDS.flatMap((d) => [[`drill/${d}`, DECKS[d][0]], [`drill/${d}/list`, `${DECKS[d][0]} listesi`]])),
  "exam/run": "Test", "exam/result": "Sonuç", "exam/misses": "Yanlış defteri",
};

const html = (entry: string, title: string) => `<!DOCTYPE html>
<html lang="tr" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<title>${title} · kotoba</title>
<script>try{document.documentElement.dataset.theme=JSON.parse(localStorage.getItem("kotoba.v3")).settings.theme||"light"}catch(e){}</script>
</head>
<body>
<div id="root"></div>
<script type="module" src="/src/entry/${entry}.tsx"></script>
</body>
</html>
`;

const file = (dir: string) => resolve(import.meta.dirname, dir, "index.html");
const byFile = new Map(Object.keys(SECTIONS).map((d) => [file(d), SECTIONS[d]]));

function pages(): Plugin {
  return {
    name: "pages",
    enforce: "post",
    resolveId: { order: "pre", handler: (id) => (byFile.has(resolve(id)) ? resolve(id) : undefined) },
    load: { order: "pre", handler: (id) => { const s = byFile.get(resolve(id)); return s && html(...s); } },
    generateBundle(_, bundle) {
      const source = (dir: string) => String((bundle[dir ? `${dir}/index.html` : "index.html"] as { source: string }).source);
      const retitle = (s: string, t: string) => s.replace(/<title>.*?<\/title>/, `<title>${t} · kotoba</title>`);
      for (const [path, title] of Object.entries(SUB))
        this.emitFile({ type: "asset", fileName: `${path}/index.html`, source: retitle(source(path.split("/")[0]), title) });
      this.emitFile({ type: "asset", fileName: "404.html", source: source("") });
    },
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const path = (req.url ?? "/").split("?")[0];
        if (!req.headers.accept?.includes("text/html") || /\.\w+$/.test(path)) return next();
        const s = SECTIONS[path.split("/")[1] ?? ""] ?? SECTIONS[""];
        res.setHeader("Content-Type", "text/html");
        res.end(await server.transformIndexHtml(req.url!, html(...s)));
      });
    },
  };
}

// GitHub Pages: https://lxppyter.github.io/kotoba/
export default defineConfig(({ command, isPreview }) => ({
  base: command === "build" || isPreview ? "/kotoba/" : "/",
  appType: "mpa",
  plugins: [react(), pages()],
  server: { port: 5173 },
  // GitHub Pages "Deploy from a branch": main dalındaki docs/ klasörü yayınlanır
  build: {
    outDir: "docs", emptyOutDir: true, chunkSizeWarningLimit: 1500, // kelime listesi pakete gömülü
    rollupOptions: { input: Object.keys(SECTIONS).map(file) },
  },
}));
