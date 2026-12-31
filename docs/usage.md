# Usage

```bash
bun add @stacksjs/ts-game-engine
```

## A match without a browser

```ts
import { createSkirmishSession, PUBLISHED_RULES, record, restore, save, stepAI, verify } from '@stacksjs/ts-game-engine'
import { createFullAI } from '@stacksjs/ts-game-engine/simulation/ai-advanced'

const session = createSkirmishSession({
  template: 'continent', size: 'small', resources: 'high', victory: 'elimination', seed: 42,
  players: [
    { name: 'North', civilization: 'roman', controller: 'computer', team: 1 },
    { name: 'South', civilization: 'egyptian', controller: 'computer', team: 2 },
  ],
})

const match = record(session)
const opponents = [1, 2].map(player => ({ ai: createFullAI(player, { difficulty: 'normal' }), sequence: { next: 0 } }))
for (let tick = 0; tick < 1200; tick++) {
  for (const { ai, sequence } of opponents) stepAI({ ...session, enqueue: match.enqueue }, ai, sequence)
  match.advance()
}

const copy = restore(save(session), PUBLISHED_RULES)
console.log({
  tick: session.state.tick,
  buildings: session.view(1).buildings.length,
  restored: copy.checksum() === session.checksum(),
  replay: verify(match.replay(), PUBLISHED_RULES),
})
```

## Modules

Import from the package root, from a domain, or from one module. Importing a
single module loads that module and what it needs, and nothing else.

| Import | What it holds |
|---|---|
| `/simulation` | Sessions, rules, economy, logistics, routing, combat, naval, siege, religion, trade, missions, AI, saves and replays |
| `/generation` | Skirmish maps, seeds, starting settlements and victory missions |
| `/editor` | The scenario editing model with undo |
| `/command` | Troop groups, formations, patrols, ferries, build plans and economy doctrines |
| `/analysis` | Scores, match statistics, stock, placement yield and supply bottlenecks |
| `/kingdom` | The persistent kingdom simulation and its battles |
| `/timing` | Frame budgets and simulation speed |
| `/persistence` | Checkpoints with a verified fallback generation, save compression and restart points |
| `/netcode` | Per-seat observations with checksums, and spectator frames |
| `/rendering` | The canvas renderer, scene graph, terrain, minimap, player colors and effects |
| `/audio` | The event-driven sound scheduler and the Web Audio backend |
| `/input` | Pan, zoom, selection and map targeting |

```ts
import { distance } from '@stacksjs/ts-game-engine/simulation/geometry'
import { createRenderer } from '@stacksjs/ts-game-engine/rendering/renderer'
```

`@stacksjs/ts-game-engine/simulation/runtime` holds the simulation without the
catalog of published rules. Use it when the host already has its rules profile.

## Rules and versions

A rules profile describes terrain, goods, buildings, professions and combat as
data. A save names the profile it was played with, and `PUBLISHED_RULES` keeps
every published version, so an old save or replay keeps its own rules after an
update. The frozen snapshots are in [`profiles/`](https://github.com/stacksjs/ts-game-engine/tree/main/profiles); run
`bun run profiles:pack` after adding one.

## What you supply

The engine contains no graphics, sound or music. The renderer and the audio
backend load them from your own host. By default they look under `/images/atlas/`,
`/assets/settlers-original/` and `/audio/`.

`createWebAudioBackend({ translate })` takes the text for spoken alerts, and
`browserCheckpointStore(host)` takes any host with an atomic storage call.
