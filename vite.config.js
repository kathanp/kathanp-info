import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

function storefrontDemo() {
  function rewrite(req, _res, next) {
    const url = req.url ?? ''
    const path = url.split('?')[0]
    if (path.startsWith('/demo/gardenlawn') && !path.split('/').pop()?.includes('.')) {
      req.url = '/demo/gardenlawn/index.html'
    }
    next()
  }

  return {
    name: 'storefront-demo',
    configureServer(server) {
      server.middlewares.use(rewrite)
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewrite)
    },
  }
}

export default defineConfig({
  plugins: [react(), storefrontDemo()],
})
