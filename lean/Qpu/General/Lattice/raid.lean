import Qpu.General.Lattice.around
import Qpu.General.Lattice.coins
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.faces_harmonic
import Qpu.General.Lattice.rays

theorem raid : faces = coins * rays ∧ faces = rays + rays := ⟨around, faces_harmonic⟩
