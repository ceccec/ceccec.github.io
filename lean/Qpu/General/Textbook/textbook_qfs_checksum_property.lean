
/-- the name and the integrity control are two quantities of different widths: the fold that names is narrower than
any digest carried beside it, sha256 sits below the floor CNSA_CORE asks for and sha512 above it, so a dataset may
carry a compliant digest without one object being renamed -/
theorem textbook_qfs_checksum_property : Qpu.Verify.Uuid.totalBits < Sha2.bitLength (Sha2.sha256 Sha2.abc) ∧ Sha2.bitLength (Sha2.sha256 Sha2.abc) < Sha2.bitLength (Sha2.sha384 Sha2.abc) ∧ Sha2.bitLength (Sha2.sha512 Sha2.abc) ≥ Sha2.bitLength (Sha2.sha384 Sha2.abc) := by decide +kernel
