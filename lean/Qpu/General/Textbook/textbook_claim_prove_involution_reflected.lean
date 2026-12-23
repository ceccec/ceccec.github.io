import Qpu.General.Textbook.textbook_claim_prove_involution

/-- textbook_claim_prove_involution reflected by its shape (examples: clay-reflection) -/
@[reflection] theorem textbook_claim_prove_involution_reflected (d x : Nat) (h : x ≤ d) (σ : Nat) : (σ - (x) = σ - (d - (d - x))) ∧ (σ - (x) = σ - (x * 1)) ∧ (σ - (0) = σ - (x * 0)) ∧ (σ - (d) = σ - ((d - x) + x)) := ⟨congrArg (σ - ·) (Eq.symm (textbook_claim_prove_involution d x h).1), congrArg (σ - ·) (Eq.symm (textbook_claim_prove_involution d x h).2.1), congrArg (σ - ·) (Eq.symm (textbook_claim_prove_involution d x h).2.2.1), congrArg (σ - ·) (Eq.symm (textbook_claim_prove_involution d x h).2.2.2)⟩
