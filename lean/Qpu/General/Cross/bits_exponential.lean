import Qpu.General.AesGcm
import Qpu.General.Lattice.coins
import Qpu.General.Lattice.coins_two
import Qpu.General.Lattice.n
import Qpu.General.Lattice.n_eq
import Qpu.General.Mint.mint

/-- COMPLETE CUBIC PROOF: bits as product and as nested exponential (via mint). -/
theorem bits_exponential : bits = mint (n + coins) := by rw [bits, coins_two, n_eq]
