/**
 * THE MEMO PROBE, SEALED — so a theorem about a measurement can cite the measurement.
 *
 * The registry row "the reuse+trinity speedup MEASURED (not asserted): warm memo-hit is magnitudes faster than cold
 * compute (~8000× in a probe), the 2-of-3 trinity adds a ≤3× parallel ceiling — amortized reuse only, never
 * factoring" asserts a RATIO OF TIMES. The witness generator refuses to draw it: witnesses are derived three times
 * (twice back to back, once with the last build's timing receipt moved aside) and kept only where all three agree,
 * because "a witness drawn from a noisy sensor cannot gate a commit". A live clock cannot pass that, and rightly.
 *
 * Measured 2026-12-26 before this file existed: the run ledger held 6688 sealed runs and NOT ONE carried coldNs,
 * warmNs or a speedup. So the number in that title was quotable from nothing. Writing a witness for it from a fresh
 * reading would have been a clock; writing one from memory would have been invention. Both were refused.
 *
 * This probe closes that by producing the thing the title says exists: a MEASUREMENT, taken once, sealed at its own
 * content address, with the NIST-disciplined clock beside it, appended to the same ledger every other run uses. A
 * witness may then pin those two addresses and recompute the ratio on their own numbers — frozen data in the corpus,
 * stable across all three derivations, and refutable by anyone who fetches the receipt and divides.
 *
 * WHAT IT DOES NOT DO. It measures amortized reuse on one machine at one instant: a memo hit against the cold
 * state-vector compute of the double torus's own 2×4 register. It says nothing about factoring, and the row it
 * serves says so itself — "never factoring". The cold cost here GROWS as 2ⁿ because simulating a qubit on a CPU is
 * exponentially slow; the saving measured is the saving of not recomputing, which is a property of the content
 * address, not of any quantum advantage.
 */
import { GATES, applyGate, probabilities, qubits, round, toUuid } from '../../src/0/index.ts'
import { quantumReceipt, realClock } from '../verify/quantum-clock.ts'

const TORUS_PAIRS = 2 // the double torus: two counter-rotating tori
const UUIDS_PER_TORUS = 4 // four UUID gateways on each

export async function sealMemoProbe(root = process.cwd()) {
  const clock = await realClock()
  const nQubits = TORUS_PAIRS * UUIDS_PER_TORUS // 8 — the register the row names
  const hGates = nQubits // every qubit into superposition
  const xGates = nQubits - 1 // entangle across the gateways
  const gates = hGates + xGates

  // THE COMPUTE IS COUNTED, NOT ONLY TIMED. `computes` is the deterministic half of the claim: a memo hit must not
  // increment it. If the warm call computes, the probe is measuring nothing and refuses rather than sealing a number.
  let computes = 0
  const work = (n: number): string => {
    computes += 1
    let state = qubits(n)
    for (let i = 0; i < n; i += 1) state = applyGate(state, GATES.H, i)
    for (let i = 0; i + 1 < n; i += 1) state = applyGate(state, GATES.X, i + 1)
    return toUuid(probabilities(state).map((p) => round(p * (10 ** 6))).join(','))
  }
  const memo = new Map<string, string>()
  const addressed = (n: number): string => {
    const key = `double-torus:${n}`
    const hit = memo.get(key)
    if (hit !== undefined) return hit
    const value = work(n)
    memo.set(key, value)
    return value
  }

  const t0 = process.hrtime.bigint()
  const coldValue = addressed(nQubits)
  const coldNs = process.hrtime.bigint() - t0
  const computesAfterCold = computes

  const t1 = process.hrtime.bigint()
  const warmValue = addressed(nQubits)
  const warmNs = process.hrtime.bigint() - t1

  if (computes !== 1 || computesAfterCold !== 1) throw new Error(`the warm call computed: ${computes} compute(s) for one address — nothing to seal`)
  if (warmValue !== coldValue) throw new Error('the memo returned a different value than the compute — nothing to seal')
  if (coldNs <= 0n || warmNs <= 0n) throw new Error(`the clock returned a non-positive interval (cold ${coldNs}ns, warm ${warmNs}ns) — nothing to seal`)

  const cold = quantumReceipt(
    { qubits: nQubits, gates, qubitGates: gates, method: `state vector, cold — ${gates} gates run, memo empty`, outcome: `2^${nQubits}` },
    coldNs, clock, root, true,
  )
  const warm = quantumReceipt(
    { qubits: nQubits, gates: 0, qubitGates: 0, method: 'content-addressed memo hit — zero gates run, the address answered', outcome: warmValue },
    warmNs, clock, root, true,
  )

  const ratio = Number(coldNs) / Number(warmNs)
  console.log(`  memo probe: cold ${coldNs}ns (${gates} gates, 2^${nQubits} amplitudes) · warm ${warmNs}ns (0 gates) · ${ratio.toFixed(0)}× on this reading`)
  console.log(`  sealed: cold ${cold.receipt} · warm ${warm.receipt} — both appended to the run ledger, both refutable by division`)
  return { cold: cold.receipt, warm: warm.receipt, coldNs: coldNs.toString(), warmNs: warmNs.toString(), ratio, nQubits, gates, computes }
}
