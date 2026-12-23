import Qpu.General.Lattice.around
import Qpu.General.Lattice.coins
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.plane
import Qpu.General.Lattice.rays
import Qpu.General.Lattice.seed
import Qpu.General.Mint.mint

theorem planes : plane < mint (rays + seed) ∧ coins * rays = faces := ⟨Nat.le_of_ble_eq_true rfl, around⟩
