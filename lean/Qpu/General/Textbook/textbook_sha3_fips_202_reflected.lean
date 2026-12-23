import Qpu.General.Textbook.textbook_sha3_fips_202

/-- textbook_sha3_fips_202 reflected by its shape, conjunction (examples: seal-block-sha3) -/
@[reflection] theorem textbook_sha3_fips_202_reflected (σ : Nat) : (σ - (1088) = σ - (1600 - 512)) ∧ (σ - (2 * 256) = σ - (512)) ∧ (σ - (576) = σ - (1600 - 1024)) ∧ (σ - (2 * 512) = σ - (1024)) := ⟨congrArg (σ - ·) (Eq.symm (textbook_sha3_fips_202).1), congrArg (σ - ·) (Eq.symm (textbook_sha3_fips_202).2.1), congrArg (σ - ·) (Eq.symm (textbook_sha3_fips_202).2.2.1), congrArg (σ - ·) (Eq.symm (textbook_sha3_fips_202).2.2.2)⟩
