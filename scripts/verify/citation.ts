/**
 * CITATION.cff IS GENERATED — verify:citation compares the committed file with what the sources write now, byte for byte.
 *
 * It replaced a figure check that looked for one phrase ("N machine-checked involution theorems"); the abstract stopped
 * using that phrase, the check found nothing, and reported NOT MEASURED on every run — a gap read as a pass. Now there is
 * nothing to find: the file is citationCff() of the sources (src/quantum/dist/readme), or the gate refuses and says which
 * line differs. npm run citation writes it; land runs it with the other generated artefacts.
 */
import { spawnSync } from 'node:child_process'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { citationCff } from '../../src/quantum/dist/readme/index.ts'
import { citationTreeFacts } from '../../src/pair/enforcement/ops/index.ts'

const treeFacts = citationTreeFacts

/** npm run citation — write CITATION.cff from the sources. */
export function writeCitation(root: string = process.cwd()): void {
  writeFileSync(join(root, 'CITATION.cff'), citationCff(treeFacts(root)))
  console.log('citation: CITATION.cff written from its sources')
}

/**
 * npm run citation:cut — write CITATION.cff as the gate will read it ONCE THE TAG EXISTS, which is what release-cut
 * requires before it will cut. The autonomous cut makes the annotated tag and then verifies, so inside that run
 * citationTreeFacts finds a tag: the date becomes the tag's day — HEAD's, since the tag lands on HEAD — and the file
 * gains the repository-artifact line that only a tagged record carries. Generated untagged, the committed file differs
 * from that at line 24 and again at line 60, and every release run since 1.6.0 was declared has refused the file its
 * own writers had just produced. This writes the tagged form from the same generator: nothing is typed by hand, which
 * is how the date came to be edited and silently reverted by sync:readme earlier today.
 */
export function writeCitationAsCut(root: string = process.cwd()): void {
  const version = (JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')) as { version: string }).version
  const date = spawnSync('git', ['-C', root, 'log', '-1', '--format=%cs'], { encoding: 'utf8' }).stdout.trim()
  writeFileSync(join(root, 'CITATION.cff'), citationCff({ version, date, tag: `v${version}` }))
  console.log(`citation: CITATION.cff written as the cut will read it — v${version} dated ${date}`)
}

/** verify:citation — the committed CITATION.cff is exactly what the sources write now. */
export function assertCitationIsCurrent(root: string = process.cwd()): void {
  const generated = citationCff(treeFacts(root))
  const file = join(root, 'CITATION.cff')
  const committed = existsSync(file) ? readFileSync(file, 'utf8') : ''
  if (generated === committed) { console.log(`citation: CITATION.cff is exactly what its sources write (${generated.split('\n').length} lines)`); return }
  const a = committed.split('\n'), b = generated.split('\n')
  const at = b.findIndex((line, i) => line !== a[i])
  throw new Error(`CITATION.cff has drifted from its sources at line ${at + 1}: committed "${(a[at] ?? '(end of file)').slice(0, 90)}" · sources "${(b[at] ?? '(end of file)').slice(0, 90)}" — run \`npm run citation\``)
}
