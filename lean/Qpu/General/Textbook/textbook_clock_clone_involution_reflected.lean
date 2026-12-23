import Qpu.General.Textbook.textbook_clock_clone_involution

/-- textbook_clock_clone_involution reflected by its shape (examples: clay-reflection) -/
@[reflection] theorem textbook_clock_clone_involution_reflected (d x : Nat) (h : x ≤ d) (σ : Nat) : (σ - (x) = σ - (d - (d - x))) ∧ (σ - (d) = σ - ((d - x) + x)) ∧ (σ - (d) = σ - (d - 0)) ∧ (σ - (0) = σ - (d - d)) := ⟨congrArg (σ - ·) (Eq.symm (textbook_clock_clone_involution d x h).1), congrArg (σ - ·) (Eq.symm (textbook_clock_clone_involution d x h).2.1), congrArg (σ - ·) (Eq.symm (textbook_clock_clone_involution d x h).2.2.1), congrArg (σ - ·) (Eq.symm (textbook_clock_clone_involution d x h).2.2.2)⟩
