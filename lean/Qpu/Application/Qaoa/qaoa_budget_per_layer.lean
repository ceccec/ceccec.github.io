import Qpu.Application.Qaoa.qaoaX
import Qpu.Application.Qaoa.qaoaZz
import Qpu.General.MlKem.q

/-- The budget splits per layer: ZZ cost plus X mixers over p layers is p copies
    of the single-layer count, for every p, e and q. -/
theorem qaoa_budget_per_layer (p e q : Nat) : qaoaZz p e + qaoaX p q = p * (e + q) := by
  rw [qaoaZz, qaoaX, ← Nat.left_distrib]
