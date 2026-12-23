import Qpu.General.Sha3.b

/-- two frequencies divided by their gcd give coprime quotients with the same cross product, the ratio in lowest terms: gcd(432, 440) = 8, so 432 : 440 = 54 : 55. ISO 16 states the standard tuning frequency, the note A at 440 Hz, and does not state this ratio. From Lean core's `Nat.coprime_div_gcd_div_gcd`, `Nat.mul_div_assoc`, `Nat.gcd_dvd_left` and `Nat.gcd_dvd_right`, and Mathlib's `mul_comm` (examples: clay-register) -/
theorem textbook_tuning_ratio (a b : Nat) (h : 0 < Nat.gcd a b) :
  Nat.Coprime (a / Nat.gcd a b) (b / Nat.gcd a b) ∧ a * (b / Nat.gcd a b) = b * (a / Nat.gcd a b) := by
  refine ⟨Nat.coprime_div_gcd_div_gcd h, ?_⟩
  rw [← Nat.mul_div_assoc a (Nat.gcd_dvd_right a b), ← Nat.mul_div_assoc b (Nat.gcd_dvd_left a b), mul_comm a b]
