import Qpu.General.MlDsa.k

/-- the value 2^k needs k + 1 bits (the amplitudes 2³² need 33). From Mathlib's `Nat.size_pow` (examples: none yet) -/
theorem textbook_clay_register_width (k : Nat) : Nat.size (2 ^ k) = k + 1 := Nat.size_pow
