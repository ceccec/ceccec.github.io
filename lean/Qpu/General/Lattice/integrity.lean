import Qpu.General.AesGcm
import Qpu.General.Lattice.around
import Qpu.General.Lattice.coins
import Qpu.General.Lattice.cube
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.fused
import Qpu.General.Lattice.hexbit
import Qpu.General.Lattice.quantum
import Qpu.General.Lattice.rays
import Qpu.General.Lattice.seed
import Qpu.General.Lattice.vertices
import Qpu.General.Mint.mint

theorem integrity : fused = faces * mint (bits + seed) ∧ bits = vertices * hexbit ∧ faces = coins * rays := ⟨quantum, cube, around⟩
