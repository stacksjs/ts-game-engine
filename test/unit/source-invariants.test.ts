import { describe, expect, test } from 'bun:test'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

// Properties a behavior test cannot see: which modules a file pulls in, and what
// the canvas hot paths allocate per frame.
const read = (module: string): string => readFileSync(join(import.meta.dir, `../../src/${module}.ts`), 'utf8')
const dynamicRgba = (source: string): string[] => source
  .split('\n')
  .filter(line => /rgba\([^)]*\$\{/.test(line) && !line.includes('Array.from('))

describe('source invariants', () => {
  test('rendering/renderer', () => {
    const source = read('rendering/renderer')
    expect(dynamicRgba(source)).toEqual([])
    expect(source).toContain('isIdleCarrier')
    expect(source).toContain('${item.sprite}:structures')
    expect(source).not.toContain('ctx!.createRadialGradient')
    expect(source).toContain('frameColorblind')
    expect(source).toContain("outcome === 'won' ? 'spell-bless' : 'ember'")
    expect(source).toContain('(kc << 8) | frame')
    expect(source).toContain('\'egyptian/castle\':')
    expect(source).toContain('\'asian/castle\':')
    expect(source).toContain('loadFactionOverlay')
    expect(source).toContain('state.trails')
    expect(source).toContain('vfx:gate-')
    expect(source).toContain('vfx:dock-egyptian')
    expect(source).toContain('vfx:alert-stalled')
    expect(source).toContain("lookupDirect('vfx:waterfall')")
    expect(source).toContain("lookupDirect('vfx:spell-vortex')")
    expect(source).toContain("'vfx:wood-chips'")
    expect(source).toContain("'vfx:stone-chips'")
    expect(source).toContain("'vfx:magic-sparks'")
    expect(source).toContain("'vfx:steam-amazon'")
    expect(source).toContain('willReadFrequently: true')
    expect(source).toContain('lastSoldierRank')
    expect(source).toContain("state.players[pos.owner - 1]?.civilization ?? 'roman'")
    expect(source).not.toContain('ctx!.createLinearGradient(px, py, px, py - beamH)')
    expect(source).toContain("case 'sign':")
    expect(source).toContain("item.sprite === 'siege:war-gong'")
    expect(source).toContain("item.sprite === 'siege:cannon'")
    expect(source).toContain("ev.type === 'demolished'")
  })

  test('rendering/renderer-overlays', () => {
    const source = read('rendering/renderer-overlays')
    expect(dynamicRgba(source)).toEqual([])
  })

  test('audio/audio-web', () => {
    const source = read('audio/audio-web')
    expect(source).toContain('sfx.monument-fanfare')
  })

  test('audio/audio-scheduler', () => {
    const source = read('audio/audio-scheduler')
    expect(source).toContain('monument-fanfare')
  })

  test('simulation/rules', () => {
    const source = read('simulation/rules')
    expect(source).toContain("from './reference-roman-extras'")
    expect(source).not.toContain("from './reference-factions'")
  })
})
