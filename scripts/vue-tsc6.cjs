// Runs vue-tsc on TypeScript 6 (from @typescript/typescript6) instead of the project's
// TypeScript 7, which has no classic JS API for vue-tsc to hook into. Args pass through.
const { join, dirname } = require('node:path')

const tsc6 = join(dirname(require.resolve('@typescript/typescript6/package.json')), 'lib/tsc.js')
require('vue-tsc').run(tsc6)
