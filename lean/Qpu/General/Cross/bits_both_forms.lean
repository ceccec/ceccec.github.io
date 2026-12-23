import Qpu.General.AesGcm
import Qpu.General.Lattice.coins
import Qpu.General.Lattice.coins_two
import Qpu.General.Lattice.cube
import Qpu.General.Lattice.hexbit
import Qpu.General.Lattice.n
import Qpu.General.Lattice.n_eq
import Qpu.General.Lattice.vertices
import Qpu.General.Mint.mint

theorem bits_both_forms : bits = vertices * hexbit ∧ bits = mint (n + coins) := ⟨cube, by rw [bits, coins_two, n_eq]⟩
