import Qpu.General.MlDsa.k
import Qpu.General.Textbook.textbook_sha256_fips_180_4

/-- textbook_sha256_fips_180_4 reflected by its shape (examples: seal-block-sha256) -/
@[reflection] theorem textbook_sha256_fips_180_4_reflected (m k : Nat) : (Fintype.card (Fin m → Fin k → Bool)) = (Fintype.card (Fin (m * k) → Bool)) := Eq.symm (textbook_sha256_fips_180_4 m k)
