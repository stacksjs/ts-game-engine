// Loads the built package the way a consumer does: through its own exports map,
// in Bun and in Node, once per public module.
import { readdirSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const { name, exports } = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8')) as { name: string, exports: Record<string, unknown> }
const modules = readdirSync(resolve(root, 'src'), { recursive: true, encoding: 'utf8' })
  .filter(file => file.endsWith('.ts') && !file.endsWith('index.ts'))
  .map(file => `./${file.slice(0, -3)}`)
const entries = [...Object.keys(exports).filter(entry => !entry.includes('*') && !entry.endsWith('.json')), ...modules]
for (const entry of entries) await import(name + entry.slice(1))

const { createSession, describeMap, PUBLISHED_RULES, restore, ROMAN_ENGINEERING, save } = await import(name) as typeof import('../src/index')
const session = createSession({
  rules: ROMAN_ENGINEERING, seed: 7,
  map: describeMap(ROMAN_ENGINEERING, { width: 64, height: 64, base: 'grass', seed: 7, features: [] }),
  players: [{ name: 'Rome', civilization: 'roman', start: { x: 32, y: 32 } }],
})
session.advance(100)
const copy = restore(save(session), PUBLISHED_RULES)
if (copy.checksum() !== session.checksum()) throw new Error('A restored settlement differs from the original')
console.log(`${process.versions.bun ? 'Bun' : 'Node'}: ${entries.length} entries load, checksum ${session.checksum()}`)
