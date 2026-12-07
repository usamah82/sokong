import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const root = join(dirname(fileURLToPath(import.meta.url)), '../../..')
const css = readFileSync(join(root, 'web/assets/sokong.css'), 'utf8')
const guide = readFileSync(join(root, 'context/product/style-guide.md'), 'utf8')
const index = readFileSync(join(root, 'context/README.md'), 'utf8')

const palette = [
  ['paper', '#f3f0e8', '--paper'],
  ['sheet', '#fffcf7', '--sheet'],
  ['ink', '#1c1915', '--ink'],
  ['muted', '#5c564c', '--muted'],
  ['line', '#d4cec3', '--line'],
  ['accent', '#1e3a2f', '--accent'],
  ['accent ink', '#fffcf7', '--accent-ink'],
  ['error', '#8c1d1d', '--error']
] as const

function block(source: string, selector: string) {
  const start = source.indexOf(selector)
  expect(start).toBeGreaterThanOrEqual(0)
  const open = source.indexOf('{', start)
  const close = source.indexOf('}', open)
  return source.slice(open + 1, close)
}

describe('style guide', () => {
  it('records the eight tokens and no other palette color', () => {
    const rows = [...guide.matchAll(/^\| ([^|]+?) \| `(#[0-9a-fA-F]+)` \|/gm)]
      .map(row => [row[1], row[2]!.toLowerCase()])
    expect(rows).toEqual(palette.map(([name, value]) => [name, value]))

    const hexes = [...guide.matchAll(/#[0-9a-fA-F]{3,8}/g)].map(hex => hex[0].toLowerCase())
    expect(new Set(hexes)).toEqual(new Set([...palette.map(([, value]) => value), '#fff']))

    expect(guide).toContain('The typeface is the system sans.')
    expect(guide).toContain('Body text is 16px.')
    expect(guide).toContain('A page title is 22px.')
    expect(guide).toContain('A label is 14px.')
    expect(guide).toContain('A button, a link styled as a button, and an input are at least 44px tall.')
    expect(guide).toContain('Corners on those controls are 4px.')
    expect(guide).toContain('The page padding is 16px on every side.')
    expect(guide).toContain('The column is 390px wide.')
    expect(guide).toContain('Input backgrounds stay `#fff`.')
    expect(guide).toContain('That white is not a palette color.')
    expect(guide).toContain('a horizontal stepper, a new palette, purple, a gradient, a shadow, a hero, or a card grid')
    expect(index).toContain('product/style-guide.md')
  })

  it('defines those tokens, the 390px column, and the control sizes', () => {
    const colors = [...css.matchAll(/--([a-z0-9-]+):\s*(#[0-9a-fA-F]{3,8})/g)]
      .map(color => [`--${color[1]}`, color[2]!.toLowerCase()])
    expect(colors).toEqual(palette.map(([, value, property]) => [property, value]))

    const phone = block(css, '.phone {')
    expect(phone).toMatch(/(?:^|;)\s*width:\s*390px\s*;/)
    expect(phone).toMatch(/(?:^|;)\s*padding:\s*16px\s*;/)

    const inputs = block(css, 'input[type="text"],')
    expect(inputs).toContain('min-height: 44px')
    expect(inputs).toContain('border-radius: 4px')
    expect(inputs).toContain('background: #fff')

    const controls = block(css, 'button, a.primary {')
    expect(controls).toContain('min-height: 44px')
    expect(controls).toContain('border-radius: 4px')

    expect(css).not.toMatch(/box-shadow\s*:/)
    expect(css).not.toMatch(/gradient\s*\(/)
  })
})