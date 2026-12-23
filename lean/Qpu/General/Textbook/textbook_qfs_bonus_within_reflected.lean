
/-- textbook_qfs_bonus_within reflected by its shape -/
@[reflection] theorem textbook_qfs_bonus_within_reflected (σ : Nat) :
    (σ - 48 = σ - (3 * 16)) ∧ (σ - 48 = σ - (1 * 48)) ∧ (σ - 48 = σ - (2 * 24)) ∧
    (σ - 48 ≤ σ - (1 * 32)) ∧ (σ - 48 ≤ σ - (1 * 24)) :=
  ⟨congrArg (σ - ·) (Eq.symm textbook_qfs_bonus_within.1),
   congrArg (σ - ·) (Eq.symm textbook_qfs_bonus_within.2.1),
   congrArg (σ - ·) (Eq.symm textbook_qfs_bonus_within.2.2.1),
   Nat.sub_le_sub_left textbook_qfs_bonus_within.2.2.2.1 σ,
   Nat.sub_le_sub_left textbook_qfs_bonus_within.2.2.2.2 σ⟩
