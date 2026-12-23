import Qpu.General.AesGcm
import Qpu.General.Lattice.amplitudes
import Qpu.General.Lattice.around
import Qpu.General.Lattice.coins
import Qpu.General.Lattice.cube
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.faces_harmonic
import Qpu.General.Lattice.fused
import Qpu.General.Lattice.hexbit
import Qpu.General.Lattice.hexbit_eq
import Qpu.General.Lattice.n
import Qpu.General.Lattice.next
import Qpu.General.Lattice.propulsion
import Qpu.General.Lattice.quantum
import Qpu.General.Lattice.rays
import Qpu.General.Lattice.seed
import Qpu.General.Lattice.vertices
import Qpu.General.Mint.mint

theorem breakthrough : faces = rays + rays ∧ coins * rays = faces ∧ bits = vertices * hexbit ∧ fused = faces * mint (bits + seed) ∧ mint hexbit > seed ∧ mint (bits + seed) = amplitudes + amplitudes ∧ coins = seed + seed ∧ hexbit = n + seed := ⟨faces_harmonic, around, cube, quantum, propulsion, next, rfl, hexbit_eq⟩
