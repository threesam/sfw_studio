import assert from 'node:assert/strict'
import test from 'node:test'
import product from '../schemas/product.ts'

test('a draft product can be previewed before its first variant is ready', () => {
  for (const variants of [undefined, null, [], [null], [{}]]) {
    const preview = product.preview.prepare({title: 'Draft', variants})
    assert.equal(preview.title, 'Draft')
    assert.equal(preview.media, undefined)
  }
})

test('product previews keep the image from the first variant', () => {
  const variants = [{image: {_type: 'image'}}, {image: {_type: 'image'}}]
  const preview = product.preview.prepare({title: 'Print', variants})
  assert.equal(preview.media, variants[0].image)
})
