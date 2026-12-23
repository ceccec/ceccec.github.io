import Qpu.General.Textbook.textbook_trotter

/-- textbook_trotter reflected by its shape, conjunction (examples: algorithm-trotter) -/
@[reflection] theorem textbook_trotter_reflected (σ : Nat) (hσ0 : (32) ≤ σ) : (σ - (32) < σ - (1)) ∧ (σ - (1) ≤ σ - (1)) := ⟨Nat.sub_lt_sub_left (Nat.lt_of_lt_of_le (textbook_trotter).1 hσ0) (textbook_trotter).1, Nat.sub_le_sub_left (textbook_trotter).2 σ⟩
