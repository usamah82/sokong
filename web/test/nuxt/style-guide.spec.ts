import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const root = join(dirname(fileURLToPath(import.meta.url)), '../../..')
const css = readFileSync(join(root, 'web/assets/sokong.css'), 'utf8')
const guide = readFileSync(join(root, 'context/product/style-guide.md'), 'utf8')
const index = readFileSync(join(root, 'context/README.md'), 'utf8')

const tokens = [
  ['paper', '#f3f0e8'],
  ['sheet', '#fffcf7'],
  ['ink', '#1c1915'],
  ['muted', '#5c564c'],
  ['line', '#d4cec3'],
  ['accent', '#1e3a2f'],
  ['accent ink', '#fffcf7'],
  ['error', '#8c1d1d']
] as const

describe('style guide', () => {
  it('records the tokens and the rules a later screen follows', () => {
    for (const [name, value] of tokens) {
      expect(guide.toLowerCase()).toContain(name)
      expect(guide.toLowerCase()).toContain(value)
    }
    expect(guide).toContain('16px')
    expect(guide).toContain('22px')
    expect(guide).toContain('14px')
    expect(guide).toContain('44px')
    expect(guide).toContain('4px')
    expect(guide).toContain('390px')
    expect(guide.toLowerCase()).toContain('horizontal stepper')
    expect(guide.toLowerCase()).toContain('purple')
    expect(guide.toLowerCase()).toContain('gradient')
    expect(guide.toLowerCase()).toContain('shadow')
    expect(guide.toLowerCase()).toContain('hero')
    expect(guide.toLowerCase()).toContain('card grid')
    expect(index).toContain('product/style-guide.md')
  })

  it('defines those tokens and pads the phone column by 16px', () => {
    for (const [, value] of tokens) {
      expect(css).toContain(value)
    }
    expect(css).toMatch(/\.phone\s*\{[^}]*width:\s*390px/s)
    expect(css).toMatch(/\.phone\s*\{[^}]*padding:\s*16px\s*;/s)
    expect(css).toContain('min-height: 44px')
    expect(css).toContain('border-radius: 4px')
    expect(css).not.toMatch(/box-shadow\s*:/)
    expect(css).not.toMatch(/gradient\s*\(/)
  })
})
