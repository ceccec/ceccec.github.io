import Qpu.General.MlDsa.k
import Qpu.General.Sha3.b

/-- when the verified, missing and differing copies make the bindings and one copy is verified, the rebuilds (missing and differing) are fewer than the bindings. From Mathlib's `add_comm`, `add_assoc` and `lt_add_of_pos_right`, through the instances `IsLeftCancelAdd.addLeftStrictMono_of_addLeftMono`, `instIsLeftCancelAddOfAddLeftReflectLE`, `IsOrderedCancelAddMonoid.toAddLeftReflectLE`, `Nat.instIsOrderedCancelAddMonoid`, `IsOrderedAddMonoid.toAddLeftMono` and `Nat.instIsOrderedAddMonoid` (examples: raid-bit-zero-verify) -/
theorem textbook_raid_bit_zero_verify (v m d b : Nat) (h : v + m + d = b) (k : 1 ≤ v) : m + d + v = b ∧ m + d < b := by
  have e : m + d + v = b := by rw [add_comm, ← add_assoc]; exact h
  exact ⟨e, e ▸ lt_add_of_pos_right (m + d) k⟩
