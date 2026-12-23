import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.b

/-- a penalty's tokens, its bytes over four rounded up (b ⌈/⌉ 4), never exceed its bytes. From Mathlib's `ceilDiv_le_iff_le_mul` (examples: repository-penalty) -/
theorem textbook_penalty_tokens_bound (b : Nat) (h : 0 < b) : b ⌈/⌉ 4 ≤ b := (ceilDiv_le_iff_le_mul (by decide)).2 (by omega)
