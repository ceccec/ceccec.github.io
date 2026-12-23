import Qpu.Communication.Coil.coil
import Qpu.Communication.Coil.coil_is_faces
import Qpu.General.Lattice.around
import Qpu.General.Lattice.coins
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.faces_harmonic
import Qpu.General.Lattice.rays

theorem coil_efficiency : coil = faces ∧ faces = rays + rays ∧ coins * rays = faces := ⟨coil_is_faces, faces_harmonic, around⟩
/-- info: 'coil_efficiency' does not depend on any axioms -/
#guard_msgs in #print axioms coil_efficiency
