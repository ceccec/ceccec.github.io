import Qpu.General.AesGcm
import Qpu.General.Lattice.amplitudes
import Qpu.General.Lattice.next
import Qpu.General.Lattice.seed
import Qpu.General.Mint.mint

/-- AMPLITUDE ASYMMETRY: asymmetric and symmetric forms of amplitude constraint. -/
theorem amplitudes_from_sum : 2 * amplitudes = mint (bits + seed) := by rw [Nat.two_mul, next]
