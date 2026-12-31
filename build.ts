import { existsSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import process from 'node:process'

const root = import.meta.dir
const dist = resolve(root, 'dist')
rmSync(dist, { recursive: true, force: true })

// One output module per source module. A host that imports
// `@stacksjs/ts-game-engine/simulation/geometry` loads that file alone, never
// the published rules catalog, and its own bundler can drop what it does not
// use. The compiler also writes the declarations, because many engine
// functions rely on inferred return types.
const compiler = Bun.spawnSync([process.execPath, 'x', '--bun', 'tsc', '-p', 'tsconfig.build.json'], { cwd: root, stdout: 'inherit', stderr: 'inherit' })
if (compiler.exitCode !== 0) throw new Error('The package did not compile')

// Browsers and Node import data as modules, without import attributes.
for (const file of new Bun.Glob('src/**/*.json').scanSync(root)) {
  const data = JSON.stringify(readFileSync(resolve(root, file), 'utf8').trim())
  const output = resolve(root, file.replace(/^src/, 'dist'))
  writeFileSync(`${output}.js`, `export default JSON.parse(${data})\n`)
  rmSync(output, { force: true })
}

/** Native ESM resolution needs the full file name in every relative specifier. */
function resolveSpecifier(file: string, specifier: string): string {
  const target = resolve(dirname(file), specifier)
  for (const [suffix, isFile] of [['.js', true], ['/index.js', true]] as const) {
    if (existsSync(target + suffix) && statSync(target + suffix).isFile() === isFile) return specifier.replace(/\/$/, '') + suffix
  }
  throw new Error(`${file} imports ${specifier}, which the build did not produce`)
}

let modules = 0
for (const name of new Bun.Glob('**/*.{js,d.ts}').scanSync(dist)) {
  if (name.endsWith('.json.js')) continue
  if (name.endsWith('.js')) modules++
  const file = resolve(dist, name)
  const text = readFileSync(file, 'utf8')
  const next = text.replace(/((?:^|[\s;}])(?:from|import)\s*\(?\s*['"])(\.{1,2}(?:\/[^'"\n]*)?)(['"])/g,
    (_, before: string, specifier: string, after: string) => before + resolveSpecifier(file, specifier) + after)
  if (next !== text) writeFileSync(file, next)
}
console.log(`Built ${modules} modules`)
