import Qpu.General.Lattice.coins
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.hexbit
import Qpu.General.Lattice.n
import Qpu.General.Lattice.plane
import Qpu.General.Lattice.rays
import Qpu.General.Lattice.seed
import Qpu.General.Lattice.vertices
import Qpu.General.Mint.mint
import Qpu.General.Pi.pi_archimedes_den
import Qpu.General.Pi.pi_archimedes_num
import Qpu.General.Pi.pi_half_turn
import Qpu.General.Pi.pi_turn_degrees
import Qpu.General.Pi.pi_zu_den
import Qpu.General.Pi.pi_zu_num

/-- Every convergent at once: π's floor and its classical rational approximations, the analytic-wing ingredients. -/
theorem pi_all : mint coins - seed = 3 ∧ faces + vertices = 22 ∧ rays = 7 ∧ plane * (faces - seed) - n * n = 355 ∧ plane * hexbit + seed = 113 ∧ (faces - coins) * (plane + coins) = 360 ∧ (faces - coins) * (faces + seed) = 180 :=
  ⟨rfl, pi_archimedes_num, pi_archimedes_den, pi_zu_num, pi_zu_den, pi_turn_degrees, pi_half_turn⟩
