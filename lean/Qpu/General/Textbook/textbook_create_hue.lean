
/-- a hue is an angle modulo the full turn: adding 360 degrees gives the same hue (432 = 72 + 360 is the hue 72). From Mathlib's `Nat.add_modEq_right_iff` and `dvd_refl` (examples: css-create) -/
theorem textbook_create_hue (h : Nat) : 360 + h ≡ h [MOD 360] := Nat.add_modEq_right_iff.mpr (dvd_refl 360)
