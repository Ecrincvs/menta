/**
 * Abonelik kayıtlarının durduğu yer. Yerelde dosya, yayında Supabase (docs/bulut/odeme.sql).
 *  al(uid) → kayıt | null
 *  yaz(uid, k): yalnız verilen alanlar değişir (açık ödeme "deneme" buradan yazılmaz)
 *  denemeDegistir(uid, eskiAnahtar, yeni) → açık ödeme hâlâ eskisiyse değiştirir. Tek adımda olur: aynı anda gelen iki
 *  istekten yalnız biri true alır, böylece iki ayrı ödeme sayfası açılmaz (yayında sunucunun birçok kopyası çalışır).
 *  onayYaz(o): velinin satış sözleşmesi onayı; yalnız eklenir, değiştirilmez
 */
export async function dosyaDeposu(yol) {
  const { appendFile, mkdir, readFile, rename, writeFile } = await import('node:fs/promises')
  const { dirname } = await import('node:path')
  let veri = {}
  try {
    veri = JSON.parse(await readFile(yol, 'utf8'))
  } catch (e) {
    if (e.code !== 'ENOENT') throw e
  }
  let sira = Promise.resolve()
  const kaydet = () => {
    const is = sira.then(async () => {
      await mkdir(dirname(yol), { recursive: true })
      await writeFile(`${yol}.gecici`, JSON.stringify(veri, null, 2))
      await rename(`${yol}.gecici`, yol)
    })
    sira = is.catch(() => {})
    return is
  }
  return {
    al: async (uid) => veri[uid] ?? null,
    yaz: (uid, k) => {
      veri[uid] = { ...veri[uid], ...k }
      return kaydet()
    },
    onayYaz: async (o) => {
      await mkdir(dirname(yol), { recursive: true })
      await appendFile(`${yol}.onaylar.jsonl`, `${JSON.stringify({ ...o, zaman: new Date().toISOString() })}\n`)
    },
    denemeDegistir: async (uid, eskiAnahtar, yeni) => {
      if (!veri[uid] || (veri[uid].deneme?.anahtar ?? null) !== eskiAnahtar) return false
      veri[uid] = { ...veri[uid], deneme: yeni }
      await kaydet()
      return true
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
    async onayYaz(o) {
      const y = await getir(`${url}/rest/v1/satis_onaylari`, { method: 'POST', headers: { ...baslik, prefer: 'return=minimal' }, body: JSON.stringify(o) })
      if (!y.ok) throw new Error(`satış onayı yazılamadı (${y.status})`)
    },
    async denemeDegistir(uid, eskiAnahtar, yeni) {
      const kosul = eskiAnahtar ? `deneme->>anahtar=eq.${encodeURIComponent(eskiAnahtar)}` : 'deneme=is.null'
      const y = await getir(`${tablo}?user_id=eq.${encodeURIComponent(uid)}&${kosul}&select=user_id`, { method: 'PATCH', headers: { ...baslik, prefer: 'return=representation' }, body: JSON.stringify({ deneme: yeni }) })
      if (!y.ok) throw new Error(`açık ödeme yazılamadı (${y.status})`)
      return (await y.json()).length === 1
    },
  }
}
