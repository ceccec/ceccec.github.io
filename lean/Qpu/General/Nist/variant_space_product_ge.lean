import Qpu.General.Sha3.b

namespace Nist

/-- Multiplicative variant-option product over non-empty axes dominates every single axis without caps. -/
theorem variant_space_product_ge (a b : Nat) (ha : 1 ≤ a) (hb : 1 ≤ b) : a ≤ a * b ∧ b ≤ a * b :=
  ⟨Nat.le_mul_of_pos_right a hb, Nat.le_mul_of_pos_left b ha⟩

end Nist
