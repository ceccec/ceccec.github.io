import Qpu.Application.Qaoa.qaoaZz

/-- One more layer costs e more ZZ gates, for every layer count and edge set. -/
theorem qaoaZz_succ_layer (p e : Nat) : qaoaZz (p + 1) e = qaoaZz p e + e := by
  rw [qaoaZz, qaoaZz, Nat.add_mul, Nat.one_mul]
