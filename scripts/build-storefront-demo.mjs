import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { spawnSync } from "node:child_process"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const frontend = join(root, "100Project/001GardenLawn/frontend")
const dist = join(frontend, "dist")
const out = join(root, "public/demo/gardenlawn")
const base = "/demo/gardenlawn/"

if (!existsSync(frontend)) {
  if (existsSync(join(out, "index.html"))) {
    console.log("100Project is not in this checkout. Keeping the committed storefront demo.")
    process.exit(0)
  }
  console.error("GardenLawn frontend is missing, and no storefront demo is committed.")
  process.exit(1)
}

const build = spawnSync("npx", ["vite", "build", "--base", base], {
  cwd: frontend,
  stdio: "inherit",
  env: {
    ...process.env,
    VITE_USE_MSW: "true",
    VITE_API_BASE_URL: "",
    VITE_MOCK_FLAKY: "false",
  },
})

if (build.status !== 0) process.exit(build.status ?? 1)

rmSync(out, { recursive: true, force: true })
mkdirSync(out, { recursive: true })
cpSync(dist, out, { recursive: true })

const indexPath = join(out, "index.html")
let html = readFileSync(indexPath, "utf8")
html = html.replace(
  "<head>",
  `<head>
    <script>
      (function () {
        var saved = sessionStorage.getItem("gardenlawn-demo-path");
        if (!saved) return;
        sessionStorage.removeItem("gardenlawn-demo-path");
        history.replaceState(null, "", saved);
      })();
    </script>`,
)
writeFileSync(indexPath, html)
console.log("Wrote storefront demo to public/demo/gardenlawn")
