import Qpu.Application.Qaoa.qaoaZz

/-- One more edge costs p more ZZ gates, for every edge count and layer depth. -/
theorem qaoaZz_succ_edge (p e : Nat) : qaoaZz p (e + 1) = qaoaZz p e + p := by
  rw [qaoaZz, qaoaZz, Nat.mul_succ]
