import Qpu.General.Octave.c

/-- PBKDF2, as NIST SP 800-132 §5.3 specifies it, derives a key of len bytes in ⌈len / h⌉ = (len + h − 1) / h blocks of the h-byte HMAC output, the fewest blocks covering the key: that count is at most c exactly when len ≤ h · c (a 32-byte key from HMAC-SHA256's 32-byte blocks takes 1 block). From Mathlib's `Nat.ceilDiv_eq_add_pred_div`, `ceilDiv_le_iff_le_mul` (examples: seal-pbkdf2) -/
theorem textbook_pbkdf2_blocks (len h c : Nat) (hh : 0 < h) : (len + h - 1) / h ≤ c ↔ len ≤ h * c := by
  rw [← Nat.ceilDiv_eq_add_pred_div]
  exact ceilDiv_le_iff_le_mul hh
