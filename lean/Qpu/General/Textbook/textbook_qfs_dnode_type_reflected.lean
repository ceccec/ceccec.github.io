
/-- textbook_qfs_dnode_type reflected by its shape -/
@[reflection] theorem textbook_qfs_dnode_type_reflected (σ : Nat) :
    (σ - 256 = σ - 2 ^ 8) ∧ ∀ place : Fin 255, (0 ≠ place.val + 1) :=
  ⟨congrArg (σ - ·) (Eq.symm textbook_qfs_dnode_type.1), fun place => Ne.symm (textbook_qfs_dnode_type.2 place).1⟩
