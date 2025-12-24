import { defineConfig } from 'vite'

export default async () => {
  const plugin = await import('@vitejs/plugin-react')
  const react = plugin.default ?? plugin
  return defineConfig({
    plugins: [react()],
  })
}
