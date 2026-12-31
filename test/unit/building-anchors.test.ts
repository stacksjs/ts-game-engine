import { describe, expect, test } from 'bun:test'
import { ROOF_FLAG_ANCHORS, roofFlagAnchorFor } from '../../src/rendering/building-anchors'

describe('per-civilization stronghold and harbor roof flag anchors', () => {
  test('resolves distinct calibrated roof flag anchors for all four civilizations', () => {
    const buildings = ['small-tower', 'large-tower', 'castle', 'barracks', 'harbor'] as const
    const civs = ['', 'egyptian/', 'asian/', 'amazon/'] as const
    for (const civ of civs) {
      for (const b of buildings) {
        const key = `${civ}${b}`
        expect(ROOF_FLAG_ANCHORS[key]).toBeDefined()
        const anchor = roofFlagAnchorFor(`building:${key}`, b)
        expect(anchor).toEqual(ROOF_FLAG_ANCHORS[key]!)
        expect(anchor[1]).toBeLessThan(-35)
      }
    }
    // Castles sit taller than small towers across every civilization.
    for (const civ of civs) {
      expect(roofFlagAnchorFor(`building:${civ}castle`, 'castle')[1])
        .toBeLessThan(roofFlagAnchorFor(`building:${civ}small-tower`, 'small-tower')[1])
    }
  })
})
