import Qpu.Application.Qaoa.qaoaParams
import Qpu.General.Lattice.coins

/-- Every layer adds exactly coins = 2 parameters, for every p. -/
theorem qaoaParams_succ (p : Nat) : qaoaParams (p + 1) = qaoaParams p + coins := by
  rw [qaoaParams, qaoaParams, Nat.mul_succ]
