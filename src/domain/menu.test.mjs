import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { products } from './menu.ts'
import { dailyLunchPool } from './daily-lunch.ts'

test('each menu item has a bundled WebP image', () => {
  for (const { name, image } of [...products, ...dailyLunchPool]) {
    assert.match(image, /^menu\/[a-z0-9-]+\.webp$/, name)
    const file = readFileSync(new URL('../../public/' + image, import.meta.url))
    assert.equal(file.toString('ascii', 0, 4), 'RIFF', name)
    assert.equal(file.toString('ascii', 8, 12), 'WEBP', name)
    assert.equal(file.readUInt32LE(4) + 8, file.length, name)
  }
})

test('the regular menu has distinct product IDs and photos', () => {
  assert.equal(new Set(products.map(product => product.id)).size, products.length)
  assert.equal(new Set(products.map(product => product.image)).size, products.length)
})
