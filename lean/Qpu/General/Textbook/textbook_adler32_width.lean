
/-- a checksum is written in at most eight hex digits exactly when it is below 16⁸, the 32 bits of Adler-32 (RFC 1950). From Mathlib's `Nat.digits_length_le_iff` (examples: attest-read) -/
theorem textbook_adler32_width (checksum : ℕ) : (Nat.digits 16 checksum).length ≤ 8 ↔ checksum < 16 ^ 8 := Nat.digits_length_le_iff (by decide) checksum
