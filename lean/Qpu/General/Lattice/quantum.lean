import Qpu.General.AesGcm
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.fused
import Qpu.General.Lattice.seed
import Qpu.General.Mint.mint

theorem quantum : fused = faces * mint (bits + seed) := rfl
