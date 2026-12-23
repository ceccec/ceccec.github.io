import Qpu.General.Lattice.around
import Qpu.General.Lattice.coins
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.faces_harmonic
import Qpu.General.Lattice.rays

theorem cluster : faces = rays + rays ∧ coins * rays = faces := ⟨faces_harmonic, around⟩
