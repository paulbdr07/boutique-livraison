import { describe, it, expect } from 'vitest'
import { verifierStock } from '../src/stock.js'

describe('verifierStock', () => {
  const stock = { 'TSHIRT-01': 5, 'MUG-02': 0 }

  it('renvoie true lorsque la quantité demandée est disponible', () => {
    expect(verifierStock(stock, 'TSHIRT-01', 3)).toBe(true)
  })

  it('renvoie true lorsque la quantité demandée correspond au stock exact', () => {
    expect(verifierStock(stock, 'TSHIRT-01', 5)).toBe(true)
  })

  it('renvoie false lorsque la quantité demandée dépasse le stock', () => {
    expect(verifierStock(stock, 'TSHIRT-01', 6)).toBe(false)
  })

  it('lève une erreur pour une référence absente du stock', () => {
    expect(() => verifierStock(stock, 'CASQUETTE-03', 1)).toThrow('Produit inconnu')
  })

  it('lève une erreur pour une quantité nulle', () => {
    expect(() => verifierStock(stock, 'TSHIRT-01', 0)).toThrow('Quantité invalide')
  })

  it('lève une erreur pour une quantité négative', () => {
    expect(() => verifierStock(stock, 'TSHIRT-01', -1)).toThrow('Quantité invalide')
  })

  it('lève une erreur pour une quantité décimale', () => {
    expect(() => verifierStock(stock, 'TSHIRT-01', 1.5)).toThrow('Quantité invalide')
  })
})
