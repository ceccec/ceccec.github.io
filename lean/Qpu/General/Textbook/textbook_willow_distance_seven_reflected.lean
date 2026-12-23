import Qpu.General.Textbook.textbook_willow_distance_seven

/-- textbook_willow_distance_seven reflected by its shape, conjunction (examples: match-willow) -/
@[reflection] theorem textbook_willow_distance_seven_reflected (σ : Nat) (hσ0 : (101) ≤ σ) : (σ - (97) = σ - (7 * 7 + (7 * 7 - 1))) ∧ (σ - (101) < σ - (97)) ∧ (σ - (105) ≤ σ - (101)) := ⟨congrArg (σ - ·) (Eq.symm (textbook_willow_distance_seven).1), Nat.sub_lt_sub_left (Nat.lt_of_lt_of_le (textbook_willow_distance_seven).2.1 hσ0) (textbook_willow_distance_seven).2.1, Nat.sub_le_sub_left (textbook_willow_distance_seven).2.2 σ⟩
