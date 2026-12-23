import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.b

/-- the impossible-integer trapdoor: a semiprime minted as N = (a − b)(a + b) with centre a and gap b ≤ a is a² − b², and its second factor is the reflection 2a − (a − b) = a + b of the first. From Mathlib's `Nat.sq_sub_sq` and `mul_comm` (examples: algorithm-impossible-create, algorithm-impossible-decode) -/
theorem textbook_impossible_trapdoor (a b : Nat) (h : b ≤ a) : (a - b) * (a + b) = a ^ 2 - b ^ 2 ∧ 2 * a - (a - b) = a + b :=
  ⟨by rw [Nat.sq_sub_sq, mul_comm], by omega⟩
