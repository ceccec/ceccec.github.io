import Qpu.General.AesGcm
import Qpu.General.Lattice.amplitudes
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.fused
import Qpu.General.Lattice.next
import Qpu.General.Lattice.quantum
import Qpu.General.Lattice.seed
import Qpu.General.Mint.mint

theorem kv : fused = faces * mint (bits + seed) ∧ mint (bits + seed) = amplitudes + amplitudes := ⟨quantum, next⟩
