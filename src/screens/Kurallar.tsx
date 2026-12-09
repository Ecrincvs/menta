/**
 * KURALLAR — oyunların yanındaki açılır kutu: çocuk istediğinde açar, istemezse kapalı kalır.
 */
import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { sfx } from '../audio/sfx'
import { MOLA, type MolaOyun } from '../content/mola'

const INK = '#1b2559'
const KURAL: Record<MolaOyun, string[]> = {
  xox: ['Sırayla boş bir kareye işaretini koy: sen X, rakibin O.', 'Üç işaretini yatay, dikey ya da çapraz yan yana ilk dizen kazanır.', 'Bütün kareler dolar ve kimse dizemezse oyun berabere biter.'],
  sos: ['Her hamlede boş bir kareye S ya da O koy; harfi sen seçersin.', 'Yatay, dikey ya da çapraz “S-O-S” oluşturursan 1 puan alırsın.', 'SOS yapan bir kez daha oynar.', 'Tahta dolunca puanı çok olan kazanır.'],
  birlestir: ['Ok tuşlarıyla ya da parmağınla bütün taşları bir yöne kaydır.', 'Aynı iki sayı çarpışınca toplanır: 2 + 2 = 4, 4 + 4 = 8.', 'Her hamleden sonra tahtaya yeni bir taş gelir.', 'Hedef taşa ulaşmaya çalış; hamle kalmazsa oyun biter.'],
  solo: ['Bir taş, yanındaki taşın üstünden atlayıp hemen arkasındaki boş deliğe konur.', 'Üstünden atlanan taş tahtadan kalkar.', 'Yalnızca yatay ve dikey atlanır; çapraz atlanmaz.', 'Amaç tahtada en az taş bırakmak; en iyisi tek taş!'],
  satranc: ['Amaç rakibin şahını kaçamayacağı biçimde sıkıştırmak: buna şah mat denir.', 'Piyon ileri gider, çapraz alır; ilk hamlesinde iki kare gidebilir.', 'Kale düz, fil çapraz, vezir hem düz hem çapraz gider.', 'At “L” biçiminde gider ve taşların üstünden atlayabilir.', 'Şah her yöne bir kare gider. Şahın tehdit altındaysa (şah) onu korumalısın.', 'Son sıraya ulaşan piyon vezir olur.'],
  dort: ['Sırayla bir sütuna dokun: taşın o sütunun en altındaki boş yere düşer.', 'Dört taşını yatay, dikey ya da çapraz yan yana ilk dizen kazanır.', 'Rakibin üç taşı yan yana geldiyse dördüncünün yerini kapat.', 'Bütün kareler dolar ve kimse dizemezse oyun berabere biter.'],
  kizma: ['Sırayla zar atılır. Yuvadaki piyonu yola çıkarmak için 6 atmalısın.', '6 atan bir kez daha atar.', 'Yolda hiç piyonun yoksa üç kez deneme hakkın vardır.', 'Piyonun rakibin piyonunun üstüne gelirse rakip piyon yuvasına döner.', 'Kendi piyonunun üstüne gelemezsin.', 'Piyonlar yolu dolaşıp kendi renklerindeki eve girer; eve tam sayıyla girilir.', 'Bütün piyonlarını eve ilk sokan kazanır.'],
}

export function Kurallar({ oyun, zorla = false }: { oyun: MolaOyun; /** alt panelde: hep açık */ zorla?: boolean }) {
  const [acikD, setAcik] = useState(false)
  const acik = zorla || acikD
  return (
    <section className="w-[min(248px,94vw)] shrink-0 rounded-[22px] border-2 border-[#b9a8ee] bg-white shadow-[0_10px_24px_rgba(70,50,140,0.14)]" style={{ color: INK }}>
      <button
        onClick={() => {
          sfx('tap')
          setAcik((a) => !a)
        }}
        aria-expanded={acik}
        aria-controls="oyun-kurallari"
        className="mk-display flex w-full items-center gap-2 px-3 py-2 text-left text-[16px]"
      >
        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#5b3fd6] text-[15px] text-white">?</span>
        <span className="flex-1">Kurallar</span>
        <span className="text-[13px] font-extrabold opacity-70">{acik ? 'Kapat ▲' : 'Aç ▼'}</span>
      </button>
      <AnimatePresence initial={false}>
        {acik && (
          <motion.div id="oyun-kurallari" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <div className="px-3 pb-3">
              <p className="mb-1.5 text-[13px] font-extrabold opacity-70">{MOLA[oyun].ad} nasıl oynanır?</p>
              <ol className="flex flex-col gap-1.5">
                {KURAL[oyun].map((k, i) => (
                  <li key={i} className="flex gap-2 text-[13px] font-bold leading-snug">
                    <span className="mk-display grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#ece6fb] text-[12px]">{i + 1}</span>
                    <span>{k}</span>
                  </li>
                ))}
              </ol>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
