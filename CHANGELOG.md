# Changelog

[Compare changes](https://github.com/stacksjs/ts-game-engine/compare/v0.1.2...v0.1.3)

## ⚡ Performance Improvements

- **rendering**: cache tree shadow, body, and sway atlas groups ([601754d](https://github.com/stacksjs/ts-game-engine/commit/601754d)) _(by Chris)_
- **rendering**: cache water/flora/overlay viewports and add stump decay ([8d9c1c1](https://github.com/stacksjs/ts-game-engine/commit/8d9c1c1)) _(by Chris)_
- **simulation**: cache AI view index and trim digest and logistics work ([7f3df13](https://github.com/stacksjs/ts-game-engine/commit/7f3df13)) _(by Chris)_

## Contributors

- _Chris_

[Compare changes](https://github.com/stacksjs/ts-game-engine/compare/v0.1.1...v0.1.2)

## ✨ Features

- **rendering**: add ship wakes and cache terrain and torso colors ([185051d](https://github.com/stacksjs/ts-game-engine/commit/185051d)) _(by Chris)_

## 🐛 Bug Fixes

- **audio**: remap false alarm cues and keep battle music per faction ([2009626](https://github.com/stacksjs/ts-game-engine/commit/2009626)) _(by Chris)_

## ⚡ Performance Improvements

- **simulation**: cut digest, AI and production allocations ([c6727e0](https://github.com/stacksjs/ts-game-engine/commit/c6727e0)) _(by Chris)_

## Contributors

- _Chris_

[Compare changes](https://github.com/stacksjs/ts-game-engine/compare/v0.1.0...v0.1.1)

## ✨ Features

- **rendering**: draw cast shadows, wind sway, smoke and embrasures ([ab2e641](https://github.com/stacksjs/ts-game-engine/commit/ab2e641)) _(by Chris)_
- **audio**: layer biome ambience, building signatures and combat foley ([acb74d5](https://github.com/stacksjs/ts-game-engine/commit/acb74d5)) _(by Chris)_

## ⚡ Performance Improvements

- **simulation**: bound AI, territory and work scans ([2e616e6](https://github.com/stacksjs/ts-game-engine/commit/2e616e6)) _(by Chris)_

## ♻️ Code Refactoring

- **simulation**: drop an unused import ([2908b67](https://github.com/stacksjs/ts-game-engine/commit/2908b67)) _(by Chris)_

## Contributors

- _Chris_

## ✨ Features

- export every engine domain from the root ([f6954a2](https://github.com/stacksjs/ts-game-engine/commit/f6954a2)) _(by Chris)_
- **input**: add map gestures and targeting ([b39b944](https://github.com/stacksjs/ts-game-engine/commit/b39b944)) _(by Chris)_
- **audio**: add the sound scheduler and web audio backend ([dc88667](https://github.com/stacksjs/ts-game-engine/commit/dc88667)) _(by Chris)_
- **rendering**: add the scene, minimap and canvas renderer ([b4341b5](https://github.com/stacksjs/ts-game-engine/commit/b4341b5)) _(by Chris)_
- **rendering**: add drawn settlement and siege art ([8b59d5f](https://github.com/stacksjs/ts-game-engine/commit/8b59d5f)) _(by Chris)_
- **rendering**: add terrain faces, materials and views ([947f6e7](https://github.com/stacksjs/ts-game-engine/commit/947f6e7)) _(by Chris)_
- **rendering**: add player colors, sprites and the atlas loader ([ee7776d](https://github.com/stacksjs/ts-game-engine/commit/ee7776d)) _(by Chris)_
- **netcode**: add seat observations and spectator frames ([7fae584](https://github.com/stacksjs/ts-game-engine/commit/7fae584)) _(by Chris)_
- **persistence**: add checkpoints and restart points ([3a88599](https://github.com/stacksjs/ts-game-engine/commit/3a88599)) _(by Chris)_
- **timing**: add frame budgets and simulation speed ([a4d0852](https://github.com/stacksjs/ts-game-engine/commit/a4d0852)) _(by Chris)_
- **kingdom**: add the persistent kingdom simulation ([2aea3e0](https://github.com/stacksjs/ts-game-engine/commit/2aea3e0)) _(by Chris)_
- **analysis**: add scores, statistics and yield analysis ([dcda09e](https://github.com/stacksjs/ts-game-engine/commit/dcda09e)) _(by Chris)_
- **command**: add troop, formation and build planning ([3245d7d](https://github.com/stacksjs/ts-game-engine/commit/3245d7d)) _(by Chris)_
- **editor**: add the scenario editing model ([6c86e8d](https://github.com/stacksjs/ts-game-engine/commit/6c86e8d)) _(by Chris)_
- **generation**: add skirmish maps, seeds and seats ([0cd5372](https://github.com/stacksjs/ts-game-engine/commit/0cd5372)) _(by Chris)_
- **simulation**: expose the runtime and full entrypoints ([0f3e02e](https://github.com/stacksjs/ts-game-engine/commit/0f3e02e)) _(by Chris)_
- **simulation**: add computer players ([5472ff5](https://github.com/stacksjs/ts-game-engine/commit/5472ff5)) _(by Chris)_
- **simulation**: add sessions, saves, replays and audits ([f5cbb3d](https://github.com/stacksjs/ts-game-engine/commit/f5cbb3d)) _(by Chris)_
- **simulation**: add missions, history and statistics ([85b2882](https://github.com/stacksjs/ts-game-engine/commit/85b2882)) _(by Chris)_
- **simulation**: add religion and divine interventions ([cb43ccd](https://github.com/stacksjs/ts-game-engine/commit/cb43ccd)) _(by Chris)_
- **simulation**: add ships, trade and diplomacy ([ebaff3b](https://github.com/stacksjs/ts-game-engine/commit/ebaff3b)) _(by Chris)_
- **simulation**: add warfare, healing, siege and thieves ([12681a2](https://github.com/stacksjs/ts-game-engine/commit/12681a2)) _(by Chris)_
- **simulation**: add logistics, production and the workforce ([6477cd7](https://github.com/stacksjs/ts-game-engine/commit/6477cd7)) _(by Chris)_
- **simulation**: add routing, settlers and territory ([57d5459](https://github.com/stacksjs/ts-game-engine/commit/57d5459)) _(by Chris)_
- **simulation**: add map generation and original map import ([7b36ab3](https://github.com/stacksjs/ts-game-engine/commit/7b36ab3)) _(by Chris)_
- **simulation**: add world state, context and digests ([4c735e5](https://github.com/stacksjs/ts-game-engine/commit/4c735e5)) _(by Chris)_
- **simulation**: keep every frozen rules profile ([ad7c225](https://github.com/stacksjs/ts-game-engine/commit/ad7c225)) _(by Chris)_
- **simulation**: add the published rules catalog ([0fba463](https://github.com/stacksjs/ts-game-engine/commit/0fba463)) _(by Chris)_
- **simulation**: add the rules profile and its validation ([a2b3b90](https://github.com/stacksjs/ts-game-engine/commit/a2b3b90)) _(by Chris)_
- **simulation**: add reference terrain, footprints and costs ([205e763](https://github.com/stacksjs/ts-game-engine/commit/205e763)) _(by Chris)_
- **simulation**: add seeded randomness, hashing and grid geometry ([54c6557](https://github.com/stacksjs/ts-game-engine/commit/54c6557)) _(by Chris)_

## 📝 Documentation

- add usage, an example match and the readme ([c5ff0b6](https://github.com/stacksjs/ts-game-engine/commit/c5ff0b6)) _(by Chris)_

## ✅ Tests

- check source invariants of the renderer and rules ([b763bd8](https://github.com/stacksjs/ts-game-engine/commit/b763bd8)) _(by Chris)_
- cover the rules generators and the frozen archive ([7f5d11c](https://github.com/stacksjs/ts-game-engine/commit/7f5d11c)) _(by Chris)_
- cover computer players, routing, rendering and audio ([70fbef3](https://github.com/stacksjs/ts-game-engine/commit/70fbef3)) _(by Chris)_
- add fixtures and the engine suites ([dc57ca7](https://github.com/stacksjs/ts-game-engine/commit/dc57ca7)) _(by Chris)_

## 👷 Build System

- add rules, reference data and package check scripts ([551b0f2](https://github.com/stacksjs/ts-game-engine/commit/551b0f2)) _(by Chris)_
- compile one module per source file ([41afec2](https://github.com/stacksjs/ts-game-engine/commit/41afec2)) _(by Chris)_

## 💚 Continuous Integration

- leave updates to buddy-bot and drop commit previews ([ea54277](https://github.com/stacksjs/ts-game-engine/commit/ea54277)) _(by Chris)_
- check, package and release through trusted publishing ([de99d4f](https://github.com/stacksjs/ts-game-engine/commit/de99d4f)) _(by Chris)_

## 🔧 Chores

- scaffold the package from ts-starter ([07af146](https://github.com/stacksjs/ts-game-engine/commit/07af146)) _(by Chris)_

## Contributors

- _Chris_
