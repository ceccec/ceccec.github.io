import Qpu.General.Lattice.coins
import Qpu.General.Lattice.seed_eq
import Qpu.General.MlDsa.omega
import Qpu.Processing.Surfacecode.sq_ge
import Qpu.Processing.Surfacecode.surfacePhysical

/-- Every code distance yields at least one physical qubit: the patch never
    vanishes, uniformly in d. -/
theorem surfacePhysical_pos (d : Nat) : 0 < surfacePhysical d := by
  rw [surfacePhysical, seed_eq]
  have h : coins * d ≤ coins * d ^ 2 := Nat.mul_le_mul (Nat.le_refl coins) (sq_ge d)
  omega
