import Qpu.Communication.Coil.coil
import Qpu.Communication.Coil.coil_is_faces
import Qpu.General.AesGcm
import Qpu.General.Lattice.amplitudes
import Qpu.General.Lattice.around
import Qpu.General.Lattice.coins
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.faces_harmonic
import Qpu.General.Lattice.fused
import Qpu.General.Lattice.quantum
import Qpu.General.Lattice.rays
import Qpu.General.Lattice.seed
import Qpu.General.Mint.mint

theorem all_complete : 
  faces = coins * rays ∧ faces = rays + rays ∧ 
  coil = faces ∧ amplitudes = mint bits ∧ 
  fused = faces * mint (bits + seed) := 
  ⟨around, faces_harmonic, coil_is_faces, rfl, quantum⟩
