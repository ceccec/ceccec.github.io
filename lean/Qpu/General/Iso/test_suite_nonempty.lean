import Qpu.General.Lattice.n

namespace Iso

/-- ISO/IEC/IEEE 29119-3:2021: every non-empty test suite of `n + 1` identified test cases has positive cardinality.
Proved with Mathlib's `Fintype.card_fin` and `Nat.zero_lt_succ`. -/
theorem test_suite_nonempty (n : Nat) : 0 < Fintype.card (Fin (n + 1)) := by
  rw [Fintype.card_fin]
  exact Nat.zero_lt_succ n

end Iso
