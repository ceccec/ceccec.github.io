import Qpu.General.MlDsa.k

/-- a register of dimension d = 2^k has log₂ d = k, the cap of the Holevo bound in bits (one bit for a qubit, d = 2). From Mathlib's `Nat.log_pow` (examples: algorithm-holevo) -/
theorem textbook_holevo (k : Nat) : Nat.log 2 (2 ^ k) = k := Nat.log_pow Nat.one_lt_two k
