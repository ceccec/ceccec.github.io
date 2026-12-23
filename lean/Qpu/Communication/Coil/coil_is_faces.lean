import Qpu.Communication.Coil.coil
import Qpu.General.Lattice.around
import Qpu.General.Lattice.faces

theorem coil_is_faces : coil = faces := by rw [coil, around]
/-- info: 'coil_is_faces' does not depend on any axioms -/
#guard_msgs in #print axioms coil_is_faces
