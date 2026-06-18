import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const emptyShim = fileURLToPath(new URL('./src/empty-shim/index.js', import.meta.url))

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // QuickBlox SDK declares NativeScript/Node XMPP clients as dependencies
      // but only requires them on those platforms. In the browser they are
      // dead-branched after Utils.getEnv(), but bundlers still try to resolve
      // them at build time. Alias them to an empty stub.
      'nativescript-xmpp-client': emptyShim,
      'node-xmpp-client': emptyShim,
    },
  },
  server: {
    port: 3007,
    host: true,
  },
  preview: {
    port: 3007,
  },
})
