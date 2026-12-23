import Qpu.General.Lattice.seed
import Qpu.Processing.Anyon.fibAux
import Qpu.Processing.Anyon.fibFusion

/-- Unfolded at the fusion seed: the next Fibonacci count starts from (seed, seed). -/
theorem fibFusion_seed_step (nn : Nat) : fibFusion (nn + 1) = fibAux nn seed seed := rfl
