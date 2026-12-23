import Qpu.General.Lattice.n
import Qpu.General.MlDsa.k

/-- truncated subtraction cancels on the right: (n + k) − k = n, in ℕ among the models of ordered subtraction. From Mathlib's add_tsub_cancel_right. The licence reading this name once carried is textbook_licence_chain's, which decides it rather than restating a subtraction (examples: match-url-fallback) -/
theorem textbook_truncated_subtraction_cancels {α : Type*} [PartialOrder α] [AddCommSemigroup α] [Sub α] [OrderedSub α]
    [AddLeftReflectLE α] (n k : α) : n + k - k = n := add_tsub_cancel_right n k
