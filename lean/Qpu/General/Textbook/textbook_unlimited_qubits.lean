import Qpu.General.MlKem.q

/-- no register is the last: every qubit count has a larger one, and one more qubit doubles the states, 2^(q + 1) = 2 · 2^q. From Mathlib's `lt_add_one`, `pow_succ'`, `Nat.instZeroLEOneClass`, `IsLeftCancelAdd.addLeftStrictMono_of_addLeftMono`, `instIsLeftCancelAddOfAddLeftReflectLE`, `IsOrderedCancelAddMonoid.toAddLeftReflectLE`, `Nat.instIsOrderedCancelAddMonoid`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid` (examples: processor-unlimited, circuit-unlimited, echo-unlimited, match-unlimited, prose-unlimited, seal-unlimited, verify-unlimited, stripe-unlimited, fold-unlimited, repository-unlimited) -/
theorem textbook_unlimited_qubits (q : Nat) : q < q + 1 ∧ 2 ^ (q + 1) = 2 * 2 ^ q := ⟨lt_add_one q, pow_succ' 2 q⟩
