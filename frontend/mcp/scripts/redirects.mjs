import { mkdir, writeFile, readFile } from "node:fs/promises";

// Static hosts cannot apply Next.js redirects. Keep bookmarks and query strings intact.
const routes = JSON.parse(await readFile("legacy-routes.json", "utf8"));
for (const [from, to] of Object.entries(routes)) {
  await mkdir(`out/${from}`, { recursive: true });
  await writeFile(
    `out/${from}/index.html`,
    `<!doctype html>
<html lang="en"><title>Redirecting…</title>
<script>location.replace("../${to}/"+location.search+location.hash)</script>
<meta http-equiv="refresh" content="0;url=../${to}/">
<a href="../${to}/">Continue to ${to}</a></html>`,
  );
}
