import Qpu.Application.Qaoa.qaoaZz

/-- Deeper circuits never cost fewer ZZ gates, for all layer pairs and edge sets. -/
theorem qaoaZz_le_layers {p p' : Nat} (h : p ≤ p') (e : Nat) : qaoaZz p e ≤ qaoaZz p' e := by
  rw [qaoaZz, qaoaZz]
  exact Nat.mul_le_mul h (Nat.le_refl e)
