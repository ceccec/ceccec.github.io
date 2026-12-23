import Qpu.General.Textbook.textbook_ml_dsa_fips_204

/-- the contrapositive of textbook_ml_dsa_fips_204 (examples: seal-block-sign-ml-dsa-44) -/
@[reflection] theorem textbook_ml_dsa_fips_204_contrapositive (pk₁ sig₁ pk₂ sig₂ : Nat) : ¬ (pk₁ + sig₁ < pk₂ + sig₂) → ¬ ((pk₁ < pk₂) ∧ (sig₁ < sig₂)) := fun hc hh => hc (textbook_ml_dsa_fips_204 pk₁ sig₁ pk₂ sig₂ hh.1 hh.2)
