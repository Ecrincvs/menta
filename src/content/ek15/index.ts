/** 2. sınıfın 15 soruluk turu için yazılmış ek sorular: etkinlik kimliği → tek soruluk üreticiler */
import type { Gen } from '../generators/helpers'
import { TR2A } from './tr2a'
import { TR2B } from './tr2b'
import { TR2C } from './tr2c'
import { TR2D } from './tr2d'
import { MY2 } from './my2'
import { HB2A } from './hb2a'
import { HB2B } from './hb2b'

export const EK15: Record<string, Gen[]> = { ...TR2A, ...TR2B, ...TR2C, ...TR2D, ...MY2, ...HB2A, ...HB2B }
