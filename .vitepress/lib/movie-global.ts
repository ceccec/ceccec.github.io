/**
 * THE SERVED MOUNT'S ENTRY (#225). Emitted to public/movie.js by `npm run movie:port`, loaded by another site as
 * <script type="module" src="…/movie.js" integrity="sha384-…">. A module loaded by a tag has no importer, so it
 * leaves one global and fires one event; it does not mount anything by itself, because a site whose route changes
 * without a page load must be able to re-parameterise the mount, and a module body runs once per load.
 *
 * The contract is stated in public/movie-port.json — the global's name, the event's name and the params — so a
 * mounting site reads it there and types none of it.
 */
// THROUGH THE BARREL, BY LAW. .vitepress/render/index.ts is the one file here allowed to deep-import src, and
// verify:structure refused a commit that reached past it (vitepress=1). Pulling the whole re-export surface is the
// price of that law; the stand-ins make it load, which was measured rather than assumed.
import { mountBackgroundMovie, type MovieMountParams } from '../render'
import kernelTheorems from '../data/lean-axioms.json'

export type ServedMovieParams = Omit<MovieMountParams, 'kernelTheorems'>

const api = {
  /** Mounts the Movie on a canvas the caller owns and returns the stop. Call stop, then mount again, to re-parameterise. */
  mount(canvas: HTMLCanvasElement, params: ServedMovieParams): () => void {
    return mountBackgroundMovie(canvas, { ...params, kernelTheorems })
  },
} as const

;(globalThis as unknown as { doubleTorusMovie?: typeof api }).doubleTorusMovie = api
if (typeof dispatchEvent === 'function') dispatchEvent(new Event('double-torus-movie:ready'))
