/** Sahne ekrandan kısa kalınca resmin son satırları aşağı uzatılır (masa ayağı, zemin): boşluk ya da bulanıklık olmaz */
export function SahneAlti({ resim, h, uzat }: { resim: string; h: number; uzat: number }) {
  if (uzat < 1) return null
  return <svg x="0" y={h - 1} width="1600" height={uzat + 2} viewBox={`0 ${h - 5} 1600 2`} preserveAspectRatio="none"><image href={resim} width="1600" height={h} /></svg>
}
