/**
 * PDF'ten düz metin çıkarır (tarayıcıda, pdf.js ile; dosya hiçbir yere gönderilmez).
 * Yalnızca yazısı seçilebilen PDF'ler okunur; taranmış (fotoğraf) sayfalarda metin yoktur.
 * Kitaplık büyük olduğu için yalnızca ödev hazırlanırken yüklenir (dinamik içe aktarma).
 */
export async function pdfMetni(dosya: File): Promise<string> {
  const pdfjs = await import('pdfjs-dist')
  const isci = (await import('pdfjs-dist/build/pdf.worker.min.mjs?url')).default
  pdfjs.GlobalWorkerOptions.workerSrc = isci
  const belge = await pdfjs.getDocument({ data: new Uint8Array(await dosya.arrayBuffer()) }).promise
  const satirlar: string[] = []
  for (let n = 1; n <= Math.min(belge.numPages, 30); n++) {
    const sayfa = await belge.getPage(n)
    const icerik = await sayfa.getTextContent()
    // aynı yükseklikteki parçalar bir satırdır; satırlar yukarıdan aşağı, parçalar soldan sağa dizilir
    const grup = new Map<number, { x: number; s: string }[]>()
    for (const it of icerik.items) {
      if (!('str' in it) || !it.str.trim()) continue
      const y = Math.round(it.transform[5] / 3) * 3
      const anahtar = [...grup.keys()].find((k) => Math.abs(k - y) <= 3) ?? y
      if (!grup.has(anahtar)) grup.set(anahtar, [])
      grup.get(anahtar)!.push({ x: it.transform[4], s: it.str })
    }
    for (const y of [...grup.keys()].sort((a, b) => b - a)) satirlar.push(grup.get(y)!.sort((a, b) => a.x - b.x).map((p) => p.s).join(' '))
  }
  return satirlar.join('\n')
}
