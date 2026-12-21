import { sfx } from '../audio/sfx'
import { useGame } from '../state/store'

/** Menta Lab deneyini açar */
export const deneyAc = (id: string) => {
  sfx('whoosh')
  useGame.getState().go({ name: 'deney', id })
}
