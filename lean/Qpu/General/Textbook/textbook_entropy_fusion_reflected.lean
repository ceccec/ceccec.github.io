import Qpu.General.Textbook.textbook_entropy_fusion

/-- textbook_entropy_fusion reflected by its shape (examples: audit-entropy, audit-entropy-vacuum, fold-integers) -/
@[reflection] theorem textbook_entropy_fusion_reflected (f d : Nat) (σ : Nat) : σ - (f) ≤ σ - (f - d) := Nat.sub_le_sub_left (textbook_entropy_fusion f d) σ
