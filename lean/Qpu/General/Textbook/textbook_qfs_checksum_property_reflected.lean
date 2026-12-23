
/-- textbook_qfs_checksum_property reflected by its shape -/
@[reflection] theorem textbook_qfs_checksum_property_reflected (σ : Nat) (hσ0 : 256 ≤ σ) (hσ1 : 384 ≤ σ) :
    (σ - 256 < σ - 128) ∧ (σ - 384 < σ - 256) ∧ (σ - 512 ≤ σ - 384) :=
  have h0 : 128 < 256 := by decide
  have h1 : 256 < 384 := by decide
  have h2 : 384 ≤ 512 := by decide
  ⟨Nat.sub_lt_sub_left (Nat.lt_of_lt_of_le h0 hσ0) h0,
   Nat.sub_lt_sub_left (Nat.lt_of_lt_of_le h1 hσ1) h1,
   Nat.sub_le_sub_left h2 σ⟩
