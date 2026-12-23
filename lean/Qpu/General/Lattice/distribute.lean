import Qpu.General.AesGcm
import Qpu.General.Lattice.around
import Qpu.General.Lattice.coins
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.fused
import Qpu.General.Lattice.quantum
import Qpu.General.Lattice.rays
import Qpu.General.Lattice.seed
import Qpu.General.Mint.mint

theorem distribute : fused = faces * mint (bits + seed) ∧ faces = coins * rays := ⟨quantum, around⟩
