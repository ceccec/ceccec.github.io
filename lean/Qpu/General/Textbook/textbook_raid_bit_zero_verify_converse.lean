import Qpu.General.Sha3.b

/-- the converse of textbook_raid_bit_zero_verify, proved. From Mathlib's `add_assoc`, `add_comm`, `lt_add_iff_pos_right`, `IsLeftCancelAdd.addLeftStrictMono_of_addLeftMono`, `instIsLeftCancelAddOfAddLeftReflectLE`, `IsOrderedCancelAddMonoid.toAddLeftReflectLE`, `Nat.instIsOrderedCancelAddMonoid`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid` and `contravariant_lt_of_covariant_le` (examples: raid-bit-zero-verify) -/
@[reflection] theorem textbook_raid_bit_zero_verify_converse (v m d b : Nat) : (m + d + v = b ∧ m + d < b) → (v + m + d = b) ∧ (1 ≤ v) :=
  fun hc => ⟨(add_assoc v m d).trans ((add_comm v (m + d)).trans hc.1), (lt_add_iff_pos_right (m + d)).mp (hc.1.symm ▸ hc.2)⟩
