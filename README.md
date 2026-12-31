# ts-game-engine

[![npm version][npm-version-src]][npm-version-href]
[![GitHub Actions][github-actions-src]][github-actions-href]

A deterministic settlement strategy game engine in TypeScript. It runs the
world, its computer players and its replays in Bun, Node or a browser, and it
has no runtime dependencies.

It was extracted from [The Settlers III Remake](https://github.com/stacksjs/the-settlers-iii-remake),
which runs on it.

## Install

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

The same seed and the same orders always give the same checksums. That is what
makes saves, replays and multiplayer verification work.
[`examples/headless.ts`](examples/headless.ts) is this program; run it with
`bun examples/headless.ts`.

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
update. The frozen snapshots are in [`profiles/`](profiles); run
`bun run profiles:pack` after adding one.

## What you supply

The engine contains no graphics, sound or music. The renderer and the audio
backend load them from your own host. By default they look under `/images/atlas/`,
`/assets/settlers-original/` and `/audio/`.

`createWebAudioBackend({ translate })` takes the text for spoken alerts, and
`browserCheckpointStore(host)` takes any host with an atomic storage call.

## Development

```bash
bun install
bun test
bun run typecheck
bun run lint
bun run build && bun run check:package
```

`check:package` loads every public module through the exports map in both Bun and
Node.

Releases use `bun run release:patch`, `release:minor` or `release:major`. The tag
starts the [release workflow](.github/workflows/release.yml), which publishes to
npm through trusted publishing. No npm token is stored in the repository.

## Changelog

Please see our [releases](https://github.com/stacksjs/ts-game-engine/releases) page for what has changed recently.

## Contributing

Please see [CONTRIBUTING](.github/CONTRIBUTING.md) for details.

## Community

[Join the Stacks Discord Server](https://stacksjs.com/discord)

## Credits

Building footprints, terrain classes and terrain transitions are derived from
[settlers-remake](https://github.com/paulwedeck/settlers-remake) (MIT). Its
license is in [`third-party/`](third-party/settlers-remake-LICENSE.txt).

This project is not affiliated with Ubisoft or Blue Byte.

## License

The MIT License (MIT). Please see [LICENSE](LICENSE.md) for more information.

Made with 💙

<!-- Badges -->
[npm-version-src]: https://img.shields.io/npm/v/@stacksjs/ts-game-engine?style=flat-square
[npm-version-href]: https://npmjs.com/package/@stacksjs/ts-game-engine
[github-actions-src]: https://img.shields.io/github/actions/workflow/status/stacksjs/ts-game-engine/ci.yml?style=flat-square&branch=main
[github-actions-href]: https://github.com/stacksjs/ts-game-engine/actions?query=workflow%3Aci
