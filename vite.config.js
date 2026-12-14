import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // GitHub Pages では /task-board/ の下で公開されるため、ファイルを相対パスで読み込む
  base: './',
  plugins: [react()],
})
