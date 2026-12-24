import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import {
  addressEntropyBits,
  addressSearchCostsLog2,
  minimalRegisterWidth,
  readUuid,
  toUuid,
  uuidRegister,
} from '../../src/0/index.ts'
import { decided } from './status.ts'

/**
 * verify:qubits — 122 QUBITS PER UUID, STRICTLY, OR THE ADDRESS IS NOT THIS TREE'S.
 *
 * The register is arithmetic, not a machine: an RFC 9562 address is 32 hex digits, each carrying `width` qubits; the
 * version digit spends `width` of them and the variant class spends two more, so the free capacity is 32w − w − 2 —
 * 122 at width 4. qpu.metrics states the same number from the other side ({"free":122,"formula":"32 * 4 - 4 - 2 =
 * 122","used":122,"left":0,"full":true}), and the two must agree without either being told the answer.
 *
 * Five statements, each decided against src/0 and the receipt rather than against a number written down here:
 *   I    uuidRegister(4).free is 122 AND equals its own parts: nominal − version − gateway, computed, not asserted
 *   II   minimalRegisterWidth inverts it — 122 bits need width 4, and 121 or 123 do not both land there
 *   III  the Clay thousand-bit case still needs width 33 and is NEVER DROPPED
 *   IV   every address this tree computes reads back as version 8 with the RFC 9562 variant, so exactly those six
 *        bits are spent at width 4 and exactly 122 remain — checked on addresses, not on the function's promise
 *   V    the published receipt's register is 31 hex digits with its leading two bits clear: 122 bits exactly, none
 *        spilled into a 124-bit field that 31 digits would otherwise hold
 *
 * A gate that only compared 122 to 122 would pass on a tree whose arithmetic had been rewritten around it. These
 * compute the register from its definition and then check the number the system publishes against what came out.
 */
export function assertTwelveTwoQubitsPerUuid(root: string = process.cwd()): void {
  const r = uuidRegister(4)
  const parts = r.nominal - r.version - r.gateway
  const arithmetic: string[] = []
  if (r.free !== 122) arithmetic.push(`uuidRegister(4).free is ${r.free}, not 122`)
  if (parts !== r.free) arithmetic.push(`free ${r.free} is not nominal ${r.nominal} − version ${r.version} − gateway ${r.gateway} = ${parts}`)
  if (r.nominal !== 32 * r.width) arithmetic.push(`nominal ${r.nominal} is not 32 × width ${r.width}`)
  if (r.gateway !== 2) arithmetic.push(`the variant class spends ${r.gateway} bits, not 2`)
  decided('qubits.register-is-122', arithmetic.length, {
    evidence: () => arithmetic,
    law: 'src/0/index.ts:2619, verbatim — \"The register an address of `width` qubits per hex digit holds: reg(w) = 32w - w - 2. The version digit and the variant pair are decided, not free. At width 4 it is the 122 free bits of the address itself.\"',
    fix: 'src/0 uuidRegister — the arithmetic, not the constant',
    root,
  })

  const inverse: string[] = []
  if (minimalRegisterWidth(122) !== 4) inverse.push(`minimalRegisterWidth(122) is ${minimalRegisterWidth(122)}, not 4`)
  if (minimalRegisterWidth(1000) !== 33) inverse.push(`minimalRegisterWidth(1000) is ${minimalRegisterWidth(1000)}, not 33 — THE CLAY 1000-BIT CASE`)
  if (minimalRegisterWidth(123) === 4) inverse.push('width 4 is claimed to hold 123 bits, which is one more than it has')
  decided('qubits.width-inverts-the-register', inverse.length, {
    evidence: () => inverse,
    law: 'src/0/index.ts:2627, verbatim — \"The least width whose register holds `bits`: ceil((bits + 2) / 31). The thousand-bit case needs width 33.\"',
    fix: 'src/0 minimalRegisterWidth',
    root,
  })

  // IV — addresses, not promises. Seeds chosen so the sample cannot be special: the number itself, the formula, the
  // empty string, and the receipt's own uuid folded again.
  const seeds = ['122', '32 * 4 - 4 - 2 = 122', '', 'qubits-per-uuid', String(Date.parse('2026-12-25'))]
  const malformed = seeds
    .map((s) => ({ seed: s, uuid: toUuid(s) }))
    .map(({ seed, uuid }) => ({ seed, uuid, read: readUuid(uuid) }))
    .filter(({ read }) => read.version !== 8 || read.variant !== 'rfc9562')
    .map(({ seed, uuid, read }) => `toUuid(${JSON.stringify(seed)}) = ${uuid} reads version ${read.version} variant ${read.variant}`)
  decided('qubits.every-address-spends-exactly-six', malformed.length, {
    evidence: () => malformed,
    law: 'src/0/index.ts:2323, verbatim — \"The honest bit-budget of the 128-bit content-address. toUuid masks 6 bits - the UUID version nibble in byte 6 and the 2 variant bits in byte 8 - so its EFFECTIVE width is 122 bits and its birthday-collision bound is ~2^61, not 2^64 and emphatically not the 2^128 a cryptographic hash gives. Bit-WIDTH is not security strength.\" RFC 9562 fixes which six those are.',
    fix: 'src/0 toUuid — the RFC 9562 masks',
    root,
  })

  // V — the published register carries 122 bits and not the 124 that 31 hex digits would hold.
  const receipt = JSON.parse(readFileSync(join(root, 'public/quantum-receipt.json'), 'utf8')) as { qubitBitsHex: string }
  const hex = receipt.qubitBitsHex
  const spill: string[] = []
  if (hex.length !== Math.ceil(122 / 4)) spill.push(`qubitBitsHex is ${hex.length} hex digit(s); 122 bits need ${Math.ceil(122 / 4)}`)
  if (!/^[0-9a-f]+$/.test(hex)) spill.push(`qubitBitsHex is not lowercase hex: ${hex.slice(0, 12)}`)
  else if (parseInt(hex[0]!, 16) >> 2 !== 0) spill.push(`the leading digit ${hex[0]} spills into bit 123 or 124 — the register holds 122`)
  decided('qubits.receipt-register-does-not-spill', spill.length, {
    evidence: () => spill,
    law: 'src/0/index.ts:2619 again, on the free bits the receipt publishes, sealed under FIPS 180-4 SHA-384 as PSG-QUANTUM-CERT-V1 requires. Thirty-one hex digits carry 124 bits and the register holds 122, so the leading two are not for the receipt to claim.',
    fix: 'npm run receipt',
    root,
  })

  // VI — NOTHING OUTSIDE 122. Two paths in src/0 reach the capacity independently — uuidRegister counts the digits
  // and subtracts what the version and the variant spend; addressEntropyBits states the nominal width and what is
  // discarded — and the whole cost model reads a third, addressSearchCostsLog2's freeBits, which defaults to the
  // second. Each agreeing with the constant 122 on its own is not enough: they must agree WITH EACH OTHER, because
  // the number is only load-bearing if every path that names an address's capacity lands on the same one. The
  // search costs are then what that capacity buys, not a separate claim: preimage 2^122 classically and 2^61 under
  // Grover, collision at the birthday bound 2^61.
  const entropy = addressEntropyBits()
  const costs = addressSearchCostsLog2()
  const outside: string[] = []
  if (entropy.effectiveBits !== r.free) outside.push(`addressEntropyBits effectiveBits ${entropy.effectiveBits} ≠ uuidRegister free ${r.free}`)
  if (entropy.nominalBits - entropy.discardedBits !== entropy.effectiveBits) outside.push(`nominal ${entropy.nominalBits} − discarded ${entropy.discardedBits} ≠ effective ${entropy.effectiveBits}`)
  if (entropy.discardedBits !== r.version + r.gateway) outside.push(`discarded ${entropy.discardedBits} ≠ version ${r.version} + gateway ${r.gateway}`)
  if (costs.freeBits !== r.free) outside.push(`the cost model reads ${costs.freeBits} free bits, the register has ${r.free}`)
  if (costs.preimage.classical !== r.free) outside.push(`classical preimage 2^${costs.preimage.classical} ≠ 2^${r.free}`)
  if (costs.preimage.quantum !== Math.floor(r.free / 2)) outside.push(`Grover preimage 2^${costs.preimage.quantum} ≠ 2^${Math.floor(r.free / 2)}`)
  if (costs.collision.classical !== entropy.birthdayLog2) outside.push(`classical collision 2^${costs.collision.classical} ≠ the birthday bound 2^${entropy.birthdayLog2}`)
  decided('qubits.nothing-outside-the-register', outside.length, {
    evidence: () => outside,
    law: 'src/earth/iching/index.ts:464, verbatim — \"Not hardware supremacy. The advantage named in corpus.lean is verify_beats_recompute_by_magnitudes: re-deriving a result costs O(N), checking a Merkle receipt costs the depth of one path, log2 N.\" The costs checked here are the cited ones src/0 carries: Grover 1996, arXiv:quant-ph/9605043, and Brassard, Hoyer, Tapp 1998, arXiv:quant-ph/9705002.',
    fix: 'src/0 — uuidRegister, addressEntropyBits and addressSearchCostsLog2 are one capacity seen three ways',
    root,
  })
}
