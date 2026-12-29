import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
// @ts-expect-error — düz JS sunucu eklentisi (tipi yok)
import { elevenlabsSes } from './scripts/ses/eklenti.mjs'
// @ts-expect-error — düz JS sunucu eklentisi (tipi yok)
import { odemeSunucusu } from './scripts/odeme/eklenti.mjs'

/** Yayın paketine girmemesi gerekenleri derleme sonunda çıkarır: ham kaynak görseller ve üretim günlüğü (uygulama kullanmaz) */
const paketTemizle = () => ({
  name: 'paket-temizle',
  apply: 'build' as const,
  closeBundle() {
    for (const d of ['dist', 'dist-test']) for (const y of ['assets/art/raw', 'assets/art/generation-log.jsonl']) rmSync(`${d}/${y}`, { recursive: true, force: true })
    // herkese açık gizlilik sayfası: /gizlilik adresi sunucu ayarı gerektirmeden açılsın
    for (const d of ['dist', 'dist-test']) if (existsSync(`${d}/index.html`)) { mkdirSync(`${d}/gizlilik`, { recursive: true })
      // sayfanın kendi başlığı ve adresi olsun (arama motorları ana sayfanın kopyası sanmasın)
      writeFileSync(`${d}/gizlilik/index.html`, readFileSync(`${d}/index.html`, 'utf8').replace(/<title>.*?<\/title>/, '<title>Gizlilik ve KVKK · MentaDers</title>').replace('rel="canonical" href="https://mentaders.com/"', 'rel="canonical" href="https://mentaders.com/gizlilik/"'))
    }
  },
})

export default defineConfig({
  plugins: [react(), tailwindcss(), elevenlabsSes(), odemeSunucusu(), paketTemizle()],
  // proje skill'leri izlenmez (çok dosya, bellek yer)
  server: { watch: { ignored: ['**/.claude/**'] } },
  build: {
    chunkSizeWarningLimit: 1500,
    rollupOptions: {
      output: {
        // 3D kütüphaneleri ayrı parça: karşılama dışındaki ekranlar onu beklemeden açılır
        manualChunks(id: string) {
          if (/node_modules[\/](three|@react-three|three-stdlib|troika|camera-controls|maath)/.test(id)) return 'three'
          if (/node_modules[\/](react|react-dom|scheduler|framer-motion|motion-dom|motion-utils|zustand)[\/]/.test(id)) return 'vendor'
          return undefined
        },
      },
    },
  },
})
