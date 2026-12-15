import { describe, it, expect } from 'vitest'
import { appliquerCodePromo } from '../src/promo.js'

describe('appliquerCodePromo', () => {
  it('retire 10 % avec le code BIENVENUE10', () => {
    expect(appliquerCodePromo(100, 'BIENVENUE10')).toBe(90)
  })

  it('retire 5 € avec le code MOINS5', () => {
    expect(appliquerCodePromo(12, 'MOINS5')).toBe(7)
  })

  it('ne descend pas sous 0 € avec le code MOINS5', () => {
    expect(appliquerCodePromo(3, 'MOINS5')).toBe(0)
  })

  it('lève une erreur pour un code inconnu', () => {
    expect(() => appliquerCodePromo(20, 'INCONNU')).toThrow('Code promo invalide')
  })

  it('lève une erreur pour un montant négatif', () => {
    expect(() => appliquerCodePromo(-1, 'MOINS5')).toThrow('Montant invalide')
  })

  it('lève une erreur pour un montant non numérique', () => {
    expect(() => appliquerCodePromo('20', 'BIENVENUE10')).toThrow('Montant invalide')
  })
})
