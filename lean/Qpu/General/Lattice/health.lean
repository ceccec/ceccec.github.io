import Qpu.General.AesGcm
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.faces_harmonic
import Qpu.General.Lattice.fused
import Qpu.General.Lattice.hexbit
import Qpu.General.Lattice.propulsion
import Qpu.General.Lattice.quantum
import Qpu.General.Lattice.rays
import Qpu.General.Lattice.seed
import Qpu.General.Mint.mint

theorem health : mint hexbit > seed ∧ fused = faces * mint (bits + seed) ∧ faces = rays + rays := ⟨propulsion, quantum, faces_harmonic⟩
