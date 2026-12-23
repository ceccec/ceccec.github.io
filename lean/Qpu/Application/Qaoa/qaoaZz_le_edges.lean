import Qpu.Application.Qaoa.qaoaZz

/-- Denser graphs never cost fewer ZZ gates, for all edge pairs at any depth. -/
theorem qaoaZz_le_edges (p : Nat) {e e' : Nat} (h : e ≤ e') : qaoaZz p e ≤ qaoaZz p e' := by
  rw [qaoaZz, qaoaZz]
  exact Nat.mul_le_mul (Nat.le_refl p) h
