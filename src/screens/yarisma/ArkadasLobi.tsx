/**
 * ARKADAŞLARLA OYNA — arkadaş olunan kaşif karakterlerini çağır, ortak bir oyun seç:
 * Bilgi Yarışı (1–4 arkadaşla, kategori seçilir), XOX ya da SOS (bir arkadaşla).
 * Arkadaşlar kaşif karakterleridir (gerçek kişi değil); davet anında kabul edilir.
 */
import { motion } from 'framer-motion'
import { useState } from 'react'
import { Baslik } from './YarismaScreen'
import { DERS_IKON, Ikon } from './ikonlar'
import { sfx } from '../../audio/sfx'
import { MOLA } from '../../content/mola'
import { useGame } from '../../state/store'
import { sinifaGoreIsabet } from '../../state/karne'
import { makeRng } from '../../learning/rng'
import { adTemizle, KARAKTERLER, karakterSinifi, type Kategori, type Oyuncu } from '../../yarisma/motor'
import { OdaYonetici, yarismaAvatari, type Mac } from '../../yarisma/oda'
import { kategoriBilgi, kategorilerFor, soruSeti } from '../../yarisma/sorular'
import { BolumBaslik, Cam, ParlakButon, Rozet, Yazi } from './parcalar'

type Sinif = 1 | 2 | 3 | 4
const EN_COK = 4

export function ArkadasLobi({ ilk, geri, baslat }: { ilk?: string; geri: () => void; baslat: (kur: () => Mac) => void }) {
  const st = useGame()
  // soruların sınıfını oyuna çağıran seçer (başlangıç: kendi sınıfı)
  const [sinif, setSinif] = useState<Sinif>((st.grade ?? 1) as Sinif)
  const sinifSec = (s: Sinif) => {
    sfx('tap')
    setSinif(s)
    setKat((k) => (kategorilerFor(s).some((x) => x.id === k) ? k : kategorilerFor(s)[0].id))
  }
  const arkadaslar = KARAKTERLER.filter((k) => st.arkadaslar.includes(k.ad))
  const [davetli, setDavetli] = useState<string[]>(() => (ilk && st.arkadaslar.includes(ilk) ? [ilk] : []))
  const [kat, setKat] = useState<Kategori>(() => kategorilerFor(sinif)[0].id)

  const degistir = (ad: string) => {
    sfx('tap')
    setDavetli((d) => (d.includes(ad) ? d.filter((x) => x !== ad) : d.length < EN_COK ? [...d, ad] : d))
  }
  const yaris = () => {
    const kur = (): Mac => {
      const rng = makeRng(Date.now() % 9999)
      const sorular = soruSeti(kat, sinif, 8)
      const botlar: Oyuncu[] = davetli.map((ad) => {
        const k = KARAKTERLER.find((x) => x.ad === ad)!
        return { id: `bot-${k.avatar}`, ad: k.ad, avatar: k.avatar, bot: { isabet: sinifaGoreIsabet(0.62 + rng() * 0.14, k.ad, sinif), hiz: 0.5 + rng() * 0.15 }, puan: 0, seri: 0, dogru: 0, cevaplar: {} }
      })
      const mac = new OdaYonetici(
        { ad: `${kategoriBilgi(kat).ad} · ${sinif}. Sınıf · Arkadaş Yarışı`, kategori: kat, sinif, soruSayisi: sorular.length, sure: sinif <= 2 ? 30 : 20, mod: 'canli' },
        sorular,
        { yerel: [{ id: 'ben', ad: adTemizle(st.nickname), avatar: yarismaAvatari(st.avatar), puan: 0, seri: 0, dogru: 0, cevaplar: {} }], botlar },
      )
      setTimeout(() => mac.baslat(), 50)
      return mac
    }
    baslat(kur)
  }
  const tek = davetli.length === 1

  return (
    <div className="h-full overflow-y-auto">
      <div className="px-3 pt-3"><Baslik ad="Arkadaşlarla Oyna" geri={geri} /></div>
      <div className="mx-auto flex w-[min(1000px,96vw)] flex-col gap-4 px-2 pb-24">
        <Cam className="p-4">
          <BolumBaslik no={1}>Arkadaşlarını çağır ({davetli.length}/{EN_COK})</BolumBaslik>
          {arkadaslar.length === 0 ? (
            <Yazi className="mt-3 block">Henüz arkadaşın yok. Görevler sayfasındaki sıralamada bir kaşife dokun ve arkadaşlık isteği gönder.</Yazi>
          ) : (
            <div className="mt-3 flex flex-wrap gap-3" role="group" aria-label="Çağrılacak arkadaşlar">
              {arkadaslar.map((k) => {
                const var_ = davetli.includes(k.ad)
                return (
                  <motion.button key={k.ad} whileTap={{ scale: 0.95 }} onClick={() => degistir(k.ad)} aria-pressed={var_} className={`flex items-center gap-2 rounded-full border-2 py-1 pl-1 pr-4 ${var_ ? 'border-[#2f7fd6] bg-[#dcebff]' : 'border-[#bcd8f8] bg-white'}`}>
                    <Rozet avatar={k.avatar} size={44} />
                    <span className="flex flex-col items-start leading-tight">
                      <span className="text-[15px] font-extrabold text-[#0b2350]">{k.ad} <span className="rounded-full bg-[#dcebff] px-1.5 py-0.5 text-[11px] text-[#07356f]">{karakterSinifi(k.ad)}. sınıf</span></span>
                      <span className="text-[12px] font-extrabold" style={{ color: var_ ? '#0d4f9e' : '#56698a' }}>
                        {var_ ? '✓ Geliyor' : 'Çağır'}
                      </span>
                    </span>
                  </motion.button>
                )
              })}
            </div>
          )}
          {arkadaslar.length > 0 && arkadaslar.length < KARAKTERLER.length && <Yazi className="mt-3 block text-[13px] opacity-80">Daha çok arkadaş için sıralamadan yeni arkadaşlık istekleri gönderebilirsin.</Yazi>}
        </Cam>

        {davetli.length > 0 && (
          <>
            <Cam className="p-4">
              <BolumBaslik no={2}>Bilgi Yarışı · herkes birlikte</BolumBaslik>
              <Yazi className="mt-3 block text-[14px]">Sorular kaçıncı sınıftan gelsin?</Yazi>
              <div className="mt-1.5 flex flex-wrap gap-2" role="radiogroup" aria-label="Soruların sınıfı">
                {([1, 2, 3, 4] as const).map((s) => (
                  <button key={s} role="radio" aria-checked={sinif === s} onClick={() => sinifSec(s)} className={`rounded-full border-2 px-3.5 py-1.5 text-[15px] font-extrabold ${sinif === s ? 'border-[#0d4f9e] bg-[#0d4f9e] text-white' : 'border-[#c5defa] bg-white text-[#0b2350]'}`}>
                    {s}. Sınıf
                  </button>
                ))}
              </div>
              <Yazi className="mt-3 block text-[14px]">Konu</Yazi>
              <div className="mt-1.5 flex flex-wrap gap-2" role="radiogroup" aria-label="Kategori">
                {kategorilerFor(sinif).map((k) => (
                  <button key={k.id} role="radio" aria-checked={kat === k.id} onClick={() => { sfx('tap'); setKat(k.id) }} className={`flex items-center gap-1.5 rounded-full border-2 px-3 py-1.5 text-[15px] font-extrabold text-[#0b2350] ${kat === k.id ? 'border-[#0d4f9e] bg-[#dcebff]' : 'border-[#c5defa] bg-white'}`}>
                    <Ikon ad={DERS_IKON[k.id]} boy={22} /> {k.ad}
                  </button>
                ))}
              </div>
              <div className="mt-4">
                <ParlakButon onClick={yaris} ariaLabel="Bilgi yarışını başlat">
                  <Ikon ad="simsek" boy={26} /> Yarışı Başlat
                </ParlakButon>
              </div>
            </Cam>
            <Cam className="p-4">
              <BolumBaslik no={3}>Masa oyunları · bir arkadaşınla</BolumBaslik>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                {(['satranc', 'dort', 'xox', 'sos', 'birlestir'] as const).map((o) => (
                  <ParlakButon key={o} renk="ikinci" disabled={!tek} onClick={() => st.go({ name: 'mola', oyun: o, rakip: davetli[0] })} ariaLabel={`${MOLA[o].ad} oyna`}>
                    {MOLA[o].ad} oyna
                  </ParlakButon>
                ))}
                {!tek && <Yazi className="text-[13px] opacity-80">Bu oyunlar iki kişiliktir: yalnızca bir arkadaş seç.</Yazi>}
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-3 border-t-2 border-[#dcebff] pt-3">
                <ParlakButon disabled={davetli.length > 3} onClick={() => st.go({ name: 'mola', oyun: 'kizma', rakip: davetli.join(',') })} ariaLabel="Kızma Birader oyna">
                  Kızma Birader oyna
                </ParlakButon>
                <Yazi className="text-[13px] opacity-80">1–3 arkadaşınla birlikte oynanır.</Yazi>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-3 border-t-2 border-[#dcebff] pt-3">
                <ParlakButon onClick={() => st.go({ name: 'mola', oyun: 'solo' })} ariaLabel="Solo Test oyna">
                  Solo Test oyna
                </ParlakButon>
                <Yazi className="text-[13px] opacity-80">Tek kişilik taş bulmacası: sırayla deneyin, kimde daha az taş kalacak?</Yazi>
              </div>
            </Cam>
          </>
        )}
      </div>
    </div>
  )
}
