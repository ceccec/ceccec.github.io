import Qpu.General.MlDsa.omega
import Qpu.General.MlKem.q
import Qpu.General.Sha3.b
import Qpu.General.Witness.split_unique

namespace Witness

/-- Only the true witness decodes: for primes `p ≤ q`, a candidate centre `a` with gap `b` that splits
`(a - b) * (a + b) = p * q` with `1 < a - b` has `a - b = p` and `a + b = q`. From `Witness.split_unique`, itself
composed from Mathlib's `Nat.dvd_prime`, `Nat.Prime.pos` and `Nat.Prime.two_le`. -/
theorem witness_unique {p q a b : ℕ} (hp : p.Prime) (hq : q.Prime) (hpq : p ≤ q)
    (hN : (a - b) * (a + b) = p * q) (hd : 1 < a - b) : a - b = p ∧ a + b = q :=
  split_unique hp hq hpq (by omega) hN hd

end Witness
