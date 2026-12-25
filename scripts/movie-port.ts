/**
 * THE MOVIE AND THE SHEET, UNDER NAMES THAT DO NOT CHANGE (ceccec/ceccec.github.io#225; owner to psg, verbatim:
 * "you need to use exactly the same movie and css from ceccec.github.io without any drift whatsoever!!!").
 *
 * A site that mounts this Movie must not carry a second copy of it. The law is in lean/Qpu/General/Movie —
 * the_movie_stays_one_however_many_sites, mounting_a_site_adds_no_demand — so what crosses a repository boundary is
 * bytes under a fixed name, never source to re-implement. public/ is served at the site root, so these names answer
 * at https://ceccec.github.io/movie.css and /movie-port.json and do not move when a build re-hashes its own assets.
 *
 * The sheet is the two the theme loads, in the order it loads them (.vitepress/theme/index.ts:8 then :10):
 * src/render/ui/style.css, then packages/double-torus/double-torus.scss compiled — it is real SCSS, carrying the
 * $double-torus-angles map, so it is compiled by the sass this repository already has, not pasted.
 *
 * movie-port.json carries the SHA-384 of each emitted name, the parameter NSA's CNSA 2.0 table states. A site that
 * serves a copy reads that file to decide whether its copy is still the one this repository emits: a pin on its own
 * side can only see its own drift, and cannot see this side move ahead.
 *
 *   npm run movie:port
 */
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

export const MOVIE_PORT_FILES = ['movie.css', 'movie.js'] as const

/** The emitted stylesheet, composed exactly as the theme composes it. Pure: it reads, it does not write. */
export function movieSheet(root: string): string {
  const sheet = readFileSync(join(root, 'src/render/ui/style.css'), 'utf8')
  const sass = createRequire(join(root, 'package.json'))('sass') as typeof import('sass')
  const compiled = sass.compile(join(root, 'packages/double-torus/double-torus.scss'), { style: 'expanded' }).css
  return `${sheet.trimEnd()}\n\n${compiled.trimEnd()}\n`
}

/**
 * THE PORT STATES BOTH ALPHABETS OF ONE DIGEST. `files` is hex, which is what a byte-for-byte comparison wants;
 * `sri` is the ready attribute value, `sha384-` and the SAME digest in base64, which is the only form Subresource
 * Integrity accepts. A site handed only the hex would put it in integrity= and the browser would refuse the file for
 * its shape, which reads exactly like drift and is not.
 */
export function moviePortManifest(root: string): {
  emitted: string
  files: Record<string, string>
  sri: Record<string, string>
  bytes: Record<string, number>
  contract: Record<string, unknown>
} {
  const files: Record<string, string> = {}
  const sri: Record<string, string> = {}
  const bytes: Record<string, number> = {}
  for (const name of MOVIE_PORT_FILES) {
    const body = name === 'movie.css' ? Buffer.from(movieSheet(root)) : readFileSync(join(root, 'public', name))
    const digest = createHash('sha384').update(body).digest()
    files[name] = digest.toString('hex')
    sri[name] = `sha384-${digest.toString('base64')}`
    bytes[name] = body.byteLength
  }
  return {
    emitted: 'ceccec/ceccec.github.io',
    files,
    sri,
    bytes,
    // THE CONTRACT IS READ, NOT TYPED. A mounting site takes these names from here; nothing about them is agreed in
    // a message, because a message is a second place for one truth to live.
    contract: {
      load: '<script type="module" src="…/movie.js" integrity="…sri.movie-js…" crossorigin="anonymous">',
      global: 'doubleTorusMovie',
      event: 'double-torus-movie:ready',
      call: 'doubleTorusMovie.mount(canvas, params) → stop()',
      params: ['program', 'copy', 'dark', 'reduce', 'route?', 'idle?', 'visible?', 'watchMs?'],
      // WHAT AN OMITTED PARAM IS TAKEN TO BE, STATED WHERE THE NAMES ARE READ.
      //
      // The list above was the whole contract, so a mounting site could see that three params are optional and not
      // what it got by leaving them out. psg.bg hands five of the eight; for the other three the frame fell to
      // its own defaults, and one of them — watchMs — was taken from atMs, the clock's position inside one cycle,
      // which attunementTier then read as accrued attention. A reader's tier oscillated instead of growing, on a
      // site that had no way to know it was happening. The default is now zero, and the assumption is written here
      // beside the name, so leaving a param out is a choice a mounting site makes knowing its consequence.
      //
      // verify:movie-port holds this list against MovieMountParams and against the frame's own fallbacks.
      absent: {
        route: 'taken to be program — the observer\'s route and the painted program are the same page',
        idle: 'taken to be false — the observer is treated as present; hand the screensaver state to say otherwise',
        visible: 'taken to be true — the canvas is treated as on screen; hand document.visibilityState to say otherwise',
        watchMs: 'taken to be 0 — no accumulated watch time is claimed, so no harmonic depth unlocks. Hand a MONOTONIC accumulator of milliseconds watched while visible and not idle, persisted across visits; it is not the clock and not the frame time',
      },
      reparameterise: 'call stop(), then mount() again — the module body runs once per load',
      sheet: '<link rel="stylesheet" href="…/movie.css" integrity="…sri.movie-css…" crossorigin="anonymous">',
    },
  }
}

/**
 * The browser stand-ins the site's own build uses, read out of .vitepress/config.mts. Node cannot import that file —
 * it reaches directory imports Node refuses — and a copy of the map here would be a second thing to drift, which is
 * the subject of this whole port. So the object literal is matched in the text, brace by brace, with template
 * literals skipped: the shim sources are template strings carrying braces of their own, and a naive scan that stopped
 * at the first line beginning with } cut one in half and broke the config.
 */
export function readConfigShims(root: string): Record<string, string> {
  const text = readFileSync(join(root, '.vitepress/config.mts'), 'utf8')
  const head = text.indexOf('const shims: Record<string, string> = {')
  if (head < 0) throw new Error('.vitepress/config.mts no longer declares the shim map this emitter reads')
  const open = text.indexOf('{', head)
  let depth = 0
  let i = open
  for (; i < text.length; i++) {
    const c = text[i]!
    if (c === '`' || c === "'" || c === '"') {
      const quote = c
      i += 1
      while (i < text.length && text[i] !== quote) i += text[i] === '\\' ? 2 : 1
      continue
    }
    if (c === '{') depth += 1
    else if (c === '}') { depth -= 1; if (depth === 0) break }
  }
  if (depth !== 0) throw new Error('the shim map in .vitepress/config.mts does not close')
  // eslint-disable-next-line no-eval -- this repository own source, read at emit time; never input
  const shims = eval('(' + text.slice(open, i + 1) + ')') as Record<string, string>
  if (!shims['node:crypto']?.includes('createHash')) throw new Error('the shim map was read but carries no createHash, which the painters need at load')
  return shims
}

export async function emitMoviePort(root: string = process.cwd()): Promise<void> {
  const sheet = movieSheet(root)
  writeFileSync(join(root, 'public/movie.css'), sheet)

  // THE MODULE COMES OUT OF THIS BUILD, WITH THIS BUILD'S STAND-INS — MEASURED, NOT ASSUMED.
  // The painters call node:crypto's createHash while they load. The render harness stubs it with a function that
  // THROWS, and served as a module that dies at load with "createHash is not available to a painter" — measured in a
  // browser, after a bundle built that way had already been called a faithful port without once being loaded.
  // .vitepress/config.mts answers it with a chainable stub that survives, and that map is the one used here: read out
  // of the config by matching its braces while skipping template literals, never copied, so a change to the site's
  // stand-ins reaches the served module.
  const fromRepo = createRequire(join(root, 'package.json'))
  const { build } = fromRepo('esbuild') as typeof import('esbuild')
  const shims = readConfigShims(root)
  await build({
    entryPoints: [join(root, '.vitepress/lib/movie-global.ts')],
    bundle: true, format: 'esm', platform: 'browser', target: 'es2022', minify: true,
    outfile: join(root, 'public/movie.js'), logLevel: 'error', legalComments: 'none',
    define: { 'process.env.NODE_ENV': '"production"', 'import.meta.env': '{}' }, loader: { '.vue': 'empty' },
    plugins: [{ name: 'config-node-shims', setup(b) {
      b.onResolve({ filter: /^node:|^(fs|path|os|crypto|child_process|module|url|util|zlib|readline|worker_threads|stream|events|net|http|https)$/ }, (a) => {
        const key = a.path.startsWith('node:') ? a.path : 'node:' + a.path
        return { path: key in shims ? key : 'node:void', namespace: 'node-shim' }
      })
      b.onLoad({ filter: /.*/, namespace: 'node-shim' }, (a) => ({ contents: shims[a.path] ?? 'export default {}', loader: 'js' }))
    } }],
  })

  const manifest = moviePortManifest(root)
  writeFileSync(join(root, 'public/movie-port.json'), `${JSON.stringify(manifest, null, 2)}\n`)
  for (const name of MOVIE_PORT_FILES) {
    console.log(`movie port: public/${name} ${manifest.bytes[name]} bytes · ${manifest.sri[name]}`)
  }
  console.log(`movie port: public/movie-port.json states the contract and both alphabets of each digest`)
}
