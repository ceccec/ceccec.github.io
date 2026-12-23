
/-- textbook_qfs_bonus_length reflected by its shape -/
@[reflection] theorem textbook_qfs_bonus_length_reflected (σ : Nat) :
    (σ - (3 * 16) = σ - (6 * 8)) ∧ (σ - (1 * 48) = σ - (6 * 8)) ∧ (σ - (2 * 24) = σ - (6 * 8)) ∧
    (σ - (1 * 32) = σ - (4 * 8)) ∧ (σ - (1 * 24) = σ - (3 * 8)) :=
  ⟨congrArg (σ - ·) (Eq.symm textbook_qfs_bonus_length.1),
   congrArg (σ - ·) (Eq.symm textbook_qfs_bonus_length.2.1),
   congrArg (σ - ·) (Eq.symm textbook_qfs_bonus_length.2.2.1),
   congrArg (σ - ·) (Eq.symm textbook_qfs_bonus_length.2.2.2.1),
   congrArg (σ - ·) (Eq.symm textbook_qfs_bonus_length.2.2.2.2)⟩
