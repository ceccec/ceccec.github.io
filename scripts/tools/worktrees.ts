#!/usr/bin/env node
/**
 * THE WORKTREES, COUNTED AND CLEARED BY A TOOL AND NOT BY A PAIR OF HANDS.
 *
 * Fourteen worktrees stood across these repositories, and nobody could say from memory which held work and which were
 * spent. A hand that removes the wrong one removes it once. So this counts first and removes second, and it removes
 * ONLY a worktree that has nothing to lose: a clean tree, no commit ahead of its remote, and a branch whose tip the
 * remote already has. Anything dirty or ahead is named and left standing, with the reason printed beside it — a
 * worktree left behind for a stated reason is a finding, while one deleted with work inside is an accident.
 *
 * Every run ends with the PSG-QUANTUM-CERT-V1 trailer of the repository it ran in, so the operation is signed by the
 * same digest every commit carries.
 *
 *   node --experimental-strip-types scripts/tools/worktrees.ts            count, push what is clean and ahead, remove only what is spent
 *   node --experimental-strip-types scripts/tools/worktrees.ts --report    count and print, change nothing
 */
import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'

const REPOS = [
  'ceccec/ceccec.github.io',
  'ceccec/psg',
  'ceccec/millennium-solutions',
  'uuidna/qpu',
  'uuidna/uuidna',
]
const REPORT = process.argv.includes('--report')
const git = (cwd, ...a) => execFileSync('git', ['-C', cwd, ...a], { encoding: 'utf8' }).trim()
const tryGit = (cwd, ...a) => {
  try {
    return { ok: true, out: git(cwd, ...a) }
  } catch (e) {
    return { ok: false, out: String(e.stderr ?? e.message).trim().split('\n').slice(-1)[0] }
  }
}

const rows = []
for (const slug of REPOS) {
  const root = join(homedir(), 'github', slug)
  if (!existsSync(join(root, '.git'))) continue
  const list = tryGit(root, 'worktree', 'list', '--porcelain')
  if (!list.ok) continue
  for (const chunk of list.out.split('\n\n')) {
    const path = /^worktree (.+)$/m.exec(chunk)?.[1]
    if (!path || path === root || !existsSync(path)) continue
    const branch = /^branch refs\/heads\/(.+)$/m.exec(chunk)?.[1] ?? null
    const dirty = tryGit(path, 'status', '--porcelain').out.split('\n').filter(Boolean).length
    const head = tryGit(path, 'rev-parse', 'HEAD').out
    const onRemote = branch ? tryGit(root, 'branch', '-r', '--contains', head).out.length > 0 : false
    const ahead = branch ? Number(tryGit(path, 'rev-list', '--count', `origin/main..${branch}`).out || 0) : 0
    rows.push({ slug, path, branch, dirty, ahead, onRemote })
  }
}

const kept = []
const pushed = []
const removed = []

for (const r of rows) {
  const name = r.path.split('/').pop()
  if (r.dirty > 0) {
    kept.push(`${name}: ${r.dirty} uncommitted file(s)`)
    continue
  }
  if (!r.branch) {
    kept.push(`${name}: detached head, no branch to push`)
    continue
  }
  if (r.ahead > 0 && !r.onRemote) {
    if (REPORT) {
      kept.push(`${name}: ${r.ahead} commit(s) not on the remote`)
      continue
    }
    const p = tryGit(r.path, 'push', '-u', 'origin', r.branch)
    if (p.ok) pushed.push(`${name} → ${r.branch}`)
    else {
      kept.push(`${name}: push refused — ${p.out.slice(0, 80)}`)
      continue
    }
  }
  const stillAhead = Number(tryGit(r.path, 'rev-list', '--count', `origin/${r.branch}..${r.branch}`).out || 0)
  if (stillAhead > 0) {
    kept.push(`${name}: ${stillAhead} commit(s) still only here`)
    continue
  }
  if (REPORT) {
    removed.push(`${name} (would be removed: clean, nothing only here)`)
    continue
  }
  const root = join(homedir(), 'github', r.slug)
  const rm = tryGit(root, 'worktree', 'remove', r.path)
  if (rm.ok) removed.push(name)
  else kept.push(`${name}: remove refused — ${rm.out.slice(0, 80)}`)
}

console.log(`worktrees: ${rows.length} found · ${pushed.length} pushed · ${removed.length} ${REPORT ? 'removable' : 'removed'} · ${kept.length} kept`)
for (const p of pushed) console.log(`  pushed  ${p}`)
for (const d of removed) console.log(`  gone    ${d}`)
for (const k of kept) console.log(`  kept    ${k}`)
try {
  console.log(execFileSync('node', ['--experimental-strip-types', 'scripts/tools/quantum-receipt.ts', '--trailer'], { encoding: 'utf8' }).trim())
} catch {}
