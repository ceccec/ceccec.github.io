import Qpu.General.AesGcm
import Qpu.General.Lattice.amplitudes
import Qpu.General.Lattice.coins
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.fused
import Qpu.General.Lattice.next
import Qpu.General.Lattice.next_fused
import Qpu.General.Lattice.seed
import Qpu.General.Mint.mint

theorem next_cover : mint (bits + seed) = amplitudes + amplitudes ∧ faces * mint (bits + coins) = fused + fused := ⟨next, next_fused⟩
