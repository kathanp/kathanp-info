import { readFileSync, writeFileSync } from "node:fs"

const path = "dist/404.html"
let html = readFileSync(path, "utf8")
const boot = `<script>
      (function () {
        var path = location.pathname;
        if (path.indexOf("/demo/gardenlawn") !== 0) return;
        sessionStorage.setItem("gardenlawn-demo-path", path + location.search + location.hash);
        location.replace("/demo/gardenlawn/");
      })();
    </script>`

if (!html.includes("gardenlawn-demo-path")) {
  html = html.replace("<head>", `<head>\n    ${boot}`)
}
writeFileSync(path, html)
