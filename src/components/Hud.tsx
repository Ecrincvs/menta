import { AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { Obj } from './ui/Obj'
import { RoundIconButton } from './ui/Controls'
import { SettingsDialog } from './SettingsDialog'

/** Sağ üst: yalnız Ayarlar. Profil, yıldız ve çiçek sayısı sadece ana sayfadadır (proje sahibi, 2026-12-23) */
export function Hud() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <RoundIconButton label="Ayarlar" onClick={() => setOpen(true)} size={56}>
        <Obj name="gear" size={36} shadow={false} />
      </RoundIconButton>
      <AnimatePresence>{open && <SettingsDialog onClose={() => setOpen(false)} />}</AnimatePresence>
    </>
  )
}
