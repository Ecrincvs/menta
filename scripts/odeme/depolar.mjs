/** Abonelik kayıtlarının durduğu yer. Yerelde dosya, yayında Supabase (docs/bulut/odeme.sql). */
export async function dosyaDeposu(yol) {
  const { mkdir, readFile, rename, writeFile } = await import('node:fs/promises')
  const { dirname } = await import('node:path')
  let veri = {}
  try {
    veri = JSON.parse(await readFile(yol, 'utf8'))
  } catch (e) {
    if (e.code !== 'ENOENT') throw e
  }
  let sira = Promise.resolve()
  return {
    al: async (uid) => veri[uid] ?? null,
    yaz: (uid, k) => {
      veri[uid] = k
      const is = sira.then(async () => {
        await mkdir(dirname(yol), { recursive: true })
        await writeFile(`${yol}.gecici`, JSON.stringify(veri, null, 2))
        await rename(`${yol}.gecici`, yol)
      })
      sira = is.catch(() => {})
      return is
    },
  }
}

/** gizliAnahtar: Supabase service_role — YALNIZCA sunucuda durur, siteye ve depoya konmaz */
export function supabaseDeposu(url, gizliAnahtar, getir = fetch) {
  const baslik = { apikey: gizliAnahtar, authorization: `Bearer ${gizliAnahtar}`, 'content-type': 'application/json' }
  const tablo = `${url}/rest/v1/veli_abonelikleri`
  return {
    async al(uid) {
      const y = await getir(`${tablo}?user_id=eq.${encodeURIComponent(uid)}&select=musteri,abonelik,durum,paket,bitis,iptal_edilecek,erisim,odendi,deneme`, { headers: baslik })
      if (!y.ok) throw new Error(`abonelik okunamadı (${y.status})`)
      return (await y.json())[0] ?? null
    },
    async yaz(uid, k) {
      const y = await getir(`${tablo}?on_conflict=user_id`, { method: 'POST', headers: { ...baslik, prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify({ user_id: uid, ...k, guncel: new Date().toISOString() }) })
      if (y.ok) return
      const h = await y.json().catch(() => ({}))
      if (h.code === '23503') return // hesap silinmiş: yazılacak satır yok
      throw new Error(`abonelik yazılamadı (${y.status})`)
    },
  }
}
