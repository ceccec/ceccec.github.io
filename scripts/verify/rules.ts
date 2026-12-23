/**
 * THE RULES ARE SEALED. No agent changes them.
 *
 * The owner's order (2026-12-22): make the rules impossible to change. On the owner's machine the rule files carry the
 * macOS user-immutable flag and a Claude Code hook refuses any edit to them. A fresh clone, a cloud session and CI have
 * neither, so this gate carries the lock there: each rule file's SHA-384 (FIPS 180-4, the CNSA 2.0 parameter) must equal the digest in
 * rules.seal.json, in the working tree and in the index, or the commit and the CI build are refused.
 *
 * There is no re-seal command, on purpose: a command an agent can run is a door an agent can open. Only the owner
 * changes a rule, and with it the seal.
 */
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

export const RULES_SEAL = 'scripts/verify/rules.seal.json'

export const RULES_WAY =
  'THE WAY: restore the rule file from origin/main (git checkout origin/main -- <file>). The rules are sealed; only the owner changes them.'

/** SHA-384 of the exact bytes, lowercase hex: the suite's own hash, not a shorter one. */
export function sealDigest(bytes: Buffer | string): string {
  return createHash('sha384').update(bytes).digest('hex')
}

/**
 * Every way the observed copies depart from the seal. Pure: nothing is read here.
 * `copies` maps a rule file to the bytes found for it in one place, or null where that place holds no such file.
 */
export function rulesFindings(
  seal: Readonly<Record<string, string>>,
  where: string,
  copies: Readonly<Record<string, Buffer | string | null>>,
): string[] {
  const out: string[] = []
  const files = Object.keys(seal)
  if (!files.length) out.push(`${RULES_SEAL}: the seal names no rule file`)
  for (const file of files) {
    if (!/^[0-9a-f]{96}$/.test(seal[file] ?? '')) out.push(`${RULES_SEAL}: ${file} carries no SHA-384 digest`)
    const bytes = copies[file]
    if (bytes === undefined || bytes === null) out.push(`${file} (${where}): missing — a sealed rule file was removed`)
    else if (sealDigest(bytes) !== seal[file]) out.push(`${file} (${where}): changed — SHA-384 ${sealDigest(bytes)} is not the sealed ${seal[file]}`)
  }
  return out
}

function readSeal(root: string): Record<string, string> {
  const path = join(root, RULES_SEAL)
  if (!existsSync(path)) {
    console.error(`✗ rules: ${RULES_SEAL} is missing — the seal itself was removed`)
    process.exit(1)
  }
  return JSON.parse(readFileSync(path, 'utf8')) as Record<string, string>
}

function fromIndex(root: string, file: string): Buffer | null {
  try {
    return execFileSync('git', ['show', `:${file}`], { cwd: root, stdio: ['ignore', 'pipe', 'ignore'] })
  } catch {
    return null
  }
}

/** `npm run verify:rules` — the gate. */
export function assertRulesSealed(): void {
  const root = process.cwd()
  const seal = readSeal(root)
  const files = Object.keys(seal)
  const tree = Object.fromEntries(files.map((f) => [f, existsSync(join(root, f)) ? readFileSync(join(root, f)) : null]))
  const index = Object.fromEntries(files.map((f) => [f, fromIndex(root, f)]))
  const findings = [...rulesFindings(seal, 'working tree', tree), ...rulesFindings(seal, 'index', index)]
  if (findings.length) {
    for (const f of findings) console.error(`  ${f}`)
    console.error(`✗ rules: ${findings.length} departure(s) from the sealed rules. ${RULES_WAY}`)
    process.exit(1)
  }
  console.log(`✓ rules: ${files.length} rule file(s) match their seal (${files.join(', ')})`)
}
