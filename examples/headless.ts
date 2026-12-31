// Two computer players settle a generated map without a browser. The match is
// recorded, saved, restored and replayed, and every checksum must agree.
import { createSkirmishSession, PUBLISHED_RULES, record, restore, save, stepAI, verify } from '../src'
import { createFullAI } from '../src/simulation/ai-advanced'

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
