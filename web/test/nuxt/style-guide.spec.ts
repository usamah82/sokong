import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const root = join(dirname(fileURLToPath(import.meta.url)), '../../..')
const css = readFileSync(join(root, 'web/assets/sokong.css'), 'utf8')
const guide = readFileSync(join(root, 'context/product/style-guide.md'), 'utf8')
const index = readFileSync(join(root, 'context/README.md'), 'utf8')

const rows = [
  '| paper | `#f3f0e8` |',
  '| sheet | `#fffcf7` |',
  '| ink | `#1c1915` |',
  '| muted | `#5c564c` |',
  '| line | `#d4cec3` |',
  '| accent | `#1e3a2f` |',
  '| accent ink | `#fffcf7` |',
  '| error | `#8c1d1d` |'
] as const

const declarations = [
  '--paper: #f3f0e8',
  '--sheet: #fffcf7',
  '--ink: #1c1915',
  '--muted: #5c564c',
  '--line: #d4cec3',
  '--accent: #1e3a2f',
  '--accent-ink: #fffcf7',
  '--error: #8c1d1d'
] as const

describe('style guide', () => {
  it('records the tokens and the rules a later screen follows', () => {
    for (const row of rows) expect(guide).toContain(row)
    expect(guide).toContain('The typeface is the system sans.')
    expect(guide).toContain('Body text is 16px.')
    expect(guide).toContain('A page title is 22px.')
    expect(guide).toContain('A label is 14px.')
    expect(guide).toContain('at least 44px')
    expect(guide).toContain('Corners on those controls are 4px.')
    expect(guide).toContain('The page padding is 16px on every side.')
    expect(guide).toContain('The column is 390px wide.')
    expect(guide).toContain('Input backgrounds stay `#fff`.')
    expect(guide).toContain('That white is not a palette color.')
    expect(guide).toContain('a horizontal stepper, a new palette, purple, a gradient, a shadow, a hero, or a card grid')
    expect(index).toContain('product/style-guide.md')
  })

  it('defines those tokens and pads the phone column by 16px', () => {
    for (const declaration of declarations) expect(css).toContain(declaration)
    expect(css).toMatch(/\.phone\s*\{[^}]*width:\s*390px/s)
    expect(css).toMatch(/\.phone\s*\{[^}]*padding:\s*16px\s*;/s)
    expect(css).toContain('min-height: 44px')
    expect(css).toContain('border-radius: 4px')
    expect(css).not.toMatch(/box-shadow\s*:/)
    expect(css).not.toMatch(/gradient\s*\(/)
  })
})
