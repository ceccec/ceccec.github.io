import Qpu.General.Textbook.textbook_willow_holds_codes

/-- textbook_willow_holds_codes reflected by its shape, conjunction (examples: processor-willow) -/
@[reflection] theorem textbook_willow_holds_codes_reflected (σ : Nat) (hσ0 : (400) ≤ σ) : (σ - (105) ≤ σ - (101)) ∧ (σ - (105) ≤ σ - (103)) ∧ (σ - (400) < σ - (347)) := ⟨Nat.sub_le_sub_left (textbook_willow_holds_codes).1 σ, Nat.sub_le_sub_left (textbook_willow_holds_codes).2.1 σ, Nat.sub_lt_sub_left (Nat.lt_of_lt_of_le (textbook_willow_holds_codes).2.2 hσ0) (textbook_willow_holds_codes).2.2⟩
