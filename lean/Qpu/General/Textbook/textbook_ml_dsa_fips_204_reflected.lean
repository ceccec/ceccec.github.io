import Qpu.General.Textbook.textbook_ml_dsa_fips_204

/-- textbook_ml_dsa_fips_204 reflected by its shape (examples: seal-block-sign-ml-dsa-44) -/
@[reflection] theorem textbook_ml_dsa_fips_204_reflected (pk₁ sig₁ pk₂ sig₂ : Nat) (hpk : pk₁ < pk₂) (hsig : sig₁ < sig₂) (σ : Nat) (hσ0 : (pk₂ + sig₂) ≤ σ) : σ - (pk₂ + sig₂) < σ - (pk₁ + sig₁) := Nat.sub_lt_sub_left (Nat.lt_of_lt_of_le (textbook_ml_dsa_fips_204 pk₁ sig₁ pk₂ sig₂ hpk hsig) hσ0) (textbook_ml_dsa_fips_204 pk₁ sig₁ pk₂ sig₂ hpk hsig)
