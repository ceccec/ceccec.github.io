import Qpu.General.Textbook.textbook_h2_below_hartree_fock

/-- textbook_h2_below_hartree_fock reflected by its shape, conjunction (examples: chemistry-h2) -/
@[reflection] theorem textbook_h2_below_hartree_fock_reflected (σ : Nat) (hσ0 : (11373) ≤ σ) : (σ - (11373) < σ - (11167)) ∧ (σ - (206) = σ - (11373 - 11167)) ∧ (σ - (5) = σ - (1 + 2 + 1 + 1)) := ⟨Nat.sub_lt_sub_left (Nat.lt_of_lt_of_le (textbook_h2_below_hartree_fock).1 hσ0) (textbook_h2_below_hartree_fock).1, congrArg (σ - ·) (Eq.symm (textbook_h2_below_hartree_fock).2.1), congrArg (σ - ·) (Eq.symm (textbook_h2_below_hartree_fock).2.2)⟩
