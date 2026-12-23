
/-- the ditto copy of a nibble is its complement: the two sum to fifteen and never meet, so a second address is
always a second state and a mirror is never the state it mirrors -/
theorem textbook_qfs_ditto : ∀ nibble : Fin 16,
    nibble.val + (15 - nibble.val) = 15 ∧ 15 - nibble.val ≠ nibble.val := by decide
