/**
 * who-writes — name the process that changed a file, at the instant it changed.
 *
 * WHY THIS EXISTS. A gate of the verification stream removes the receipt block from README.md, and eleven release
 * runs could not say which: the stream spawns every gate as `npm run <gate>` under Promise.all, so the tree changes
 * with no line of output naming the hand. Reading the sources found two writers and both were cleared by measurement
 * (enforcement:trinity preserves the block and writes by rename; sync:readme is a generator, not a gate). A third
 * writer exists — the block is gone after a stream that exits 0 — and it is found by watching, not by grep.
 *
 * WHAT IT DOES. Polls one file every `--every` ms. On each change of its size or of a marker's presence it records a
 * line: the time, the size, whether the marker is there, and the command line of every node or npm process running
 * at that moment. The record is append-only JSONL beside the stream's own receipts, so it is evidence of the same
 * kind as the rest, under the same folder, and keeps its value after the fault is closed.
 *
 * It starts no process and changes no file but its own ledger: it reads, and it names what it saw.
 */
import { readFileSync, existsSync, appendFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { join } from 'node:path'

const arg = (name: string, fallback: string): string => {
  const hit = process.argv.find((a) => a.startsWith(`--${name}=`))
  return hit === undefined ? fallback : hit.slice(name.length + 3)
}

/** The processes that could be the hand: node and npm, with the gate each is running. */
export function runningGates(): readonly string[] {
  const ps = spawnSync('ps', ['-eo', 'pid,command'], { encoding: 'utf8' })
  return (ps.stdout ?? '')
    .split('\n')
    .filter((l) => /node|npm/.test(l) && !/who-writes|ps -eo/.test(l))
    .map((l) => l.trim().slice(0, 220))
}

/** One reading of the watched file: its size and whether the marker is in it. */
export function reading(path: string, marker: string): { size: number; marked: boolean } {
  if (!existsSync(path)) return { size: -1, marked: false }
  const text = readFileSync(path, 'utf8')
  return { size: text.length, marked: text.includes(marker) }
}

export async function runWhoWrites(root: string = process.cwd()): Promise<number> {
  const path = join(root, arg('path', 'README.md'))
  const marker = arg('marker', '<!-- quantum-receipt:start -->')
  const every = Number(arg('every', '150'))
  const seconds = Number(arg('for', '2400'))
  const ledger = join(root, 'scripts/verify/receipts/who-writes.jsonl')
  // THE HAND IS GONE BY THE TIME THE CHANGE IS SEEN. The first reading of this tool named only the stream itself,
  // because a gate that writes as its last act has exited before the next poll. So the gates seen since the previous
  // change are carried forward: the writer is among them, and where one gate ran in that window it is named outright.
  const seenSince = new Set<string>()
  let last = reading(path, marker)
  process.stdout.write(`  who-writes: ${path} every ${every}ms for ${seconds}s — ${last.size} chars, marker ${last.marked ? 'present' : 'ABSENT'}\n`)
  const until = Date.now() + seconds * 1000
  while (Date.now() < until) {
    await new Promise((r) => setTimeout(r, every))
    for (const line of runningGates()) {
      const gate = /npm run ([a-z0-9:_-]+)/.exec(line)?.[1] ?? /stream\.ts run([A-Za-z]+)/.exec(line)?.[1]
      if (gate !== undefined && gate !== 'verify:stream') seenSince.add(gate)
    }
    const now = reading(path, marker)
    if (now.size === last.size && now.marked === last.marked) continue
    const record = { at: new Date().toISOString(), was: last, now, running: runningGates(), seenSince: [...seenSince] }
    seenSince.clear()
    appendFileSync(ledger, `${JSON.stringify(record)}\n`)
    process.stdout.write(`  CHANGED ${last.size}→${now.size} chars, marker ${last.marked ? 'present' : 'absent'}→${now.marked ? 'present' : 'ABSENT'}\n`)
    process.stdout.write(`    gates seen since the previous change: ${record.seenSince.join(' ') || 'none'}\n`)
    for (const line of record.running.slice(0, 3)) process.stdout.write(`    ${line}\n`)
    last = now
  }
  return 0
}

/**
 * bisect — run each gate alone and name every one that changes the watched file.
 *
 * The watch narrows the window to the gates that ran between two changes, and where that window holds fifty-two
 * gates it names none of them. So each is run on its own, over a tree restored between runs, and the file is read
 * before and after: a gate that changes it is named outright, with what it did. This is slow on purpose — it is the
 * difference between a list of suspects and a verdict, and eleven release runs were spent guessing from the list.
 */
export async function runBisectWriters(root: string = process.cwd()): Promise<number> {
  const rel = arg('path', 'README.md')
  const path = join(root, rel)
  const marker = arg('marker', '<!-- quantum-receipt:start -->')
  const gates = arg('gates', '').split(',').map((g) => g.trim()).filter((g) => g.length > 0)
  const ledger = join(root, 'scripts/verify/receipts/who-writes.jsonl')
  if (gates.length === 0) {
    process.stdout.write('  bisect: pass --gates=a,b,c — the gates to run one at a time\n')
    return 2
  }
  process.stdout.write(`  bisect: ${gates.length} gate(s) over ${rel}, the tree restored between each\n`)
  const writers: string[] = []
  for (const gate of gates) {
    spawnSync('git', ['checkout', 'HEAD', '--', rel], { cwd: root, encoding: 'utf8' })
    const was = reading(path, marker)
    const ran = spawnSync('npm', ['run', gate], { cwd: root, encoding: 'utf8', timeout: 900_000 })
    const now = reading(path, marker)
    const changed = now.size !== was.size || now.marked !== was.marked
    if (changed) {
      writers.push(gate)
      appendFileSync(ledger, `${JSON.stringify({ at: new Date().toISOString(), bisect: gate, was, now })}\n`)
    }
    process.stdout.write(
      `  ${changed ? '✗' : '✓'} ${gate.padEnd(26)} exit ${String(ran.status ?? '?').padStart(3)}` +
        `${changed ? `  ${was.size}→${now.size} chars, marker ${was.marked ? 'present' : 'absent'}→${now.marked ? 'present' : 'ABSENT'}` : ''}\n`,
    )
  }
  spawnSync('git', ['checkout', 'HEAD', '--', rel], { cwd: root, encoding: 'utf8' })
  process.stdout.write(`  writers: ${writers.join(' ') || 'none of these gates touched the file'}\n`)
  return 0
}
