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

export const MOVIE_PORT_FILES = ['movie.css'] as const

/** The emitted stylesheet, composed exactly as the theme composes it. Pure: it reads, it does not write. */
export function movieSheet(root: string): string {
  const sheet = readFileSync(join(root, 'src/render/ui/style.css'), 'utf8')
  const sass = createRequire(join(root, 'package.json'))('sass') as typeof import('sass')
  const compiled = sass.compile(join(root, 'packages/double-torus/double-torus.scss'), { style: 'expanded' }).css
  return `${sheet.trimEnd()}\n\n${compiled.trimEnd()}\n`
}

export function moviePortManifest(root: string): { emitted: string; files: Record<string, string>; bytes: Record<string, number> } {
  const files: Record<string, string> = {}
  const bytes: Record<string, number> = {}
  const sheet = movieSheet(root)
  files['movie.css'] = createHash('sha384').update(sheet).digest('hex')
  bytes['movie.css'] = Buffer.byteLength(sheet)
  return { emitted: 'ceccec/ceccec.github.io', files, bytes }
}

export function emitMoviePort(root: string = process.cwd()): void {
  const sheet = movieSheet(root)
  writeFileSync(join(root, 'public/movie.css'), sheet)
  const manifest = moviePortManifest(root)
  writeFileSync(join(root, 'public/movie-port.json'), `${JSON.stringify(manifest, null, 2)}\n`)
  console.log(`movie port: public/movie.css ${manifest.bytes['movie.css']} bytes · sha384 ${manifest.files['movie.css']!.slice(0, 24)}`)
  console.log(`movie port: public/movie-port.json names ${Object.keys(manifest.files).length} file(s) for any site that serves a copy`)
}
