import Qpu.Application.Grover.groverSize
import Qpu.General.Lattice.seed
import Qpu.General.Sigma.sigma_midpoint

/-- GROVER: the diffusion operator is a reflection about the mean (2|ψ⟩⟨ψ| − I), self-inverse — σ at the Grover size. -/
theorem sigma_grover : 2 * groverSize seed - groverSize seed = groverSize seed :=
  sigma_midpoint (2 * groverSize seed) (groverSize seed) rfl
