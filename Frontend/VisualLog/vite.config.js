import react from '@vitejs/plugin-react'
import auth from 'vite-plugin-http-basic-auth'
import tailwind from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwind(),
    auth(
      [
        {username: 'admin', password: "SWSW123123123"}
      ]
    )
  ],
  server: {
    host: true,
    allowedHosts: true
  }
})
