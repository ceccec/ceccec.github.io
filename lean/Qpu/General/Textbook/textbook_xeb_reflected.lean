import Qpu.General.Textbook.textbook_xeb

/-- textbook_xeb reflected by its shape (examples: algorithm-xeb) -/
@[reflection] theorem textbook_xeb_reflected (D : Nat) (h : 1 < D) (σ : Nat) (hσ0 : (2 * D) ≤ σ) (hσ1 : (D + 1) ≤ σ) : (σ - (2 * D) < σ - (D + 1)) ∧ (σ - (D + 1) < σ - (D)) := ⟨Nat.sub_lt_sub_left (Nat.lt_of_lt_of_le (textbook_xeb D h).1 hσ0) (textbook_xeb D h).1, Nat.sub_lt_sub_left (Nat.lt_of_lt_of_le (textbook_xeb D h).2 hσ1) (textbook_xeb D h).2⟩
