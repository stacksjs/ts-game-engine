import type { Session } from '../simulation'
import { sha256 } from '../simulation/hash'
import { MAX_SAVE_BYTES } from '../simulation/save'
import { compressSave, decompressSave } from './save-compression'

/** A scenario that hands over control after a verified opening sequence instead of at tick zero. */
export interface PreparedOpening { readonly id: string, readonly tick: number, readonly checksum: string }

/** The editor places authored building sites on the first simulation tick.
 * Prepared openings hand control to the player at their recorded tick and checksum. */
export function isOpening(session: Session, prepared: readonly PreparedOpening[] = []): boolean {
  const { tick, results } = session.state
  const { id } = session.identity.content
  const opening = prepared.find(entry => entry.id === id)
  if (opening) return tick === opening.tick && session.checksum() === opening.checksum
  if (tick === 0) return true
  return id === 'custom-scenario' && tick === 1 && results.length > 0
    && results.every(result => result.tick === 0 && result.type === 'build' && result.ok)
}

// Local controller metadata only. The simulation, network and replay formats
// do not carry a second world. A missing opening never prevents resuming play.
export interface RestartPoint { sha256: string, gzip?: string, text?: string }

export function readRestartPoint(local: unknown): RestartPoint | null {
  if (!local || typeof local !== 'object' || !('restart' in local)) return null
  const point = local.restart
  if (!point || typeof point !== 'object' || !('sha256' in point) || typeof point.sha256 !== 'string' || !/^[a-f0-9]{64}$/.test(point.sha256)) return null
  if ('gzip' in point && typeof point.gzip === 'string') return { sha256: point.sha256, gzip: point.gzip }
  if ('text' in point && typeof point.text === 'string') return { sha256: point.sha256, text: point.text }
  return null
}

export function captureRestartPoint(text: string): RestartPoint {
  return { text, sha256: sha256(text) }
}

export async function packRestartPoint(point: RestartPoint): Promise<void> {
  if (!point.text) return
  try {
    const gzip = await compressSave(point.text, new AbortController().signal)
    if (gzip) {
      point.gzip = gzip
      delete point.text
    }
  }
  catch { /* Keep the original snapshot when compression is unavailable. */ }
}

export async function openingText(point: RestartPoint | null, signal: AbortSignal): Promise<string> {
  signal.throwIfAborted()
  const text = point?.text ?? (point?.gzip && await decompressSave(point.gzip, signal))
  signal.throwIfAborted()
  if (!text || text.length > MAX_SAVE_BYTES || sha256(text) !== point?.sha256)
    throw new Error('The starting position is unavailable or damaged.')
  return text
}

/** Last resort when storage will take the current game but not its opening. */
export function withoutRestartPoint(text: string): string {
  if (!text.includes('"restart":')) return text
  try {
    const saved = JSON.parse(text)
    if (!readRestartPoint(saved?.local)) return text
    delete saved.local.restart
    return JSON.stringify(saved)
  }
  catch { return text }
}
