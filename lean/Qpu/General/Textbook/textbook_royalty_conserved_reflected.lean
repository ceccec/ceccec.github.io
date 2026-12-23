import Qpu.General.Textbook.textbook_royalty_conserved

/-- textbook_royalty_conserved reflected by its shape (examples: stripe-royalty, stripe-royalty-escrow) -/
@[reflection] theorem textbook_royalty_conserved_reflected (f p x : Nat) (hp : p ≤ f) (hx : x = f - p) (σ : Nat) : (σ - (f) = σ - (p + x)) ∧ (σ - (0) = σ - (f - p - x)) := ⟨congrArg (σ - ·) (Eq.symm (textbook_royalty_conserved f p x hp hx).1), congrArg (σ - ·) (Eq.symm (textbook_royalty_conserved f p x hp hx).2)⟩
