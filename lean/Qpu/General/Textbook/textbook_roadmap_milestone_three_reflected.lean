import Qpu.General.Textbook.textbook_roadmap_milestone_three

/-- textbook_roadmap_milestone_three reflected by its shape, conjunction (examples: roadmap-milestone-3) -/
@[reflection] theorem textbook_roadmap_milestone_three_reflected (σ : Nat) : (σ - (1000) = σ - (10 ^ 3)) ∧ (σ - (6) ≤ σ - (3)) ∧ (σ - (50000000) = σ - (50000 * 10 ^ 3)) := ⟨congrArg (σ - ·) (Eq.symm (textbook_roadmap_milestone_three).1), Nat.sub_le_sub_left (textbook_roadmap_milestone_three).2.1 σ, congrArg (σ - ·) (Eq.symm (textbook_roadmap_milestone_three).2.2)⟩
