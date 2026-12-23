import Qpu.General.AesGcm
import Qpu.General.Lattice.amplitudes
import Qpu.General.Lattice.next
import Qpu.General.Lattice.seed
import Qpu.General.Mint.mint

theorem handle : amplitudes = mint bits ∧ mint (bits + seed) = amplitudes + amplitudes := ⟨rfl, next⟩
