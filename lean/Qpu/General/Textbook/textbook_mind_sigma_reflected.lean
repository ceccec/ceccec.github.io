import Qpu.General.Textbook.textbook_mind_sigma

/-- textbook_mind_sigma reflected by its shape (examples: clay-reflection) -/
@[reflection] theorem textbook_mind_sigma_reflected (d x : ℕ) (h : x ≤ d) : ((x) = (d - (d - x))) ∧ ((d - x) = (d - (d - (d - x)))) ∧ ((d) = ((d - x) + x)) := ⟨Eq.symm (textbook_mind_sigma d x h).1, Eq.symm (textbook_mind_sigma d x h).2.1, Eq.symm (textbook_mind_sigma d x h).2.2⟩
