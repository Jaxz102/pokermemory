// Type-checks the project in two passes:
//
//  1. TypeScript 7 (the project's `typescript` package, native compiler) checks every
//     `.ts` file and the Vite config.
//  2. vue-tsc checks `.vue` single-file components. vue-tsc is built on the classic
//     TypeScript JS API, which TypeScript 7 no longer ships, so it runs on TypeScript 6
//     from Microsoft's `@typescript/typescript6` compatibility package.
//
// Compilers are resolved by package path, never via `node_modules/.bin/tsc`: npm hoists
// `@typescript/old` (an alias of typescript@6), and its `tsc` binary can win that
// symlink over TypeScript 7's.
import { spawnSync } from 'node:child_process'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'

const require = createRequire(import.meta.url)

/** Absolute path of a file inside an installed package, bypassing its `exports` map. */
const packageFile = (name, file) => join(dirname(require.resolve(`${name}/package.json`)), file)

const tscBin = require('typescript/package.json').bin.tsc
const tsc7 = packageFile('typescript', tscBin)

if (!require('typescript/package.json').version.startsWith('7.')) {
  throw new Error('Expected TypeScript 7 as the `typescript` package')
}

const steps = [
  { label: 'TypeScript 7: src', args: [tsc7, '-p', 'tsconfig.app.json'] },
  { label: 'TypeScript 7: vite.config.ts', args: [tsc7, '-p', 'tsconfig.node.json'] },
  {
    label: 'vue-tsc (TypeScript 6): .vue files',
    args: [join(import.meta.dirname, 'vue-tsc6.cjs'), '-p', 'tsconfig.app.json'],
  },
]

let failed = false
for (const { label, args } of steps) {
  console.log(`> ${label}`)
  const { status } = spawnSync(process.execPath, args, { stdio: 'inherit' })
  if (status !== 0) failed = true
}
process.exit(failed ? 1 : 0)
