import Qpu.General.AesGcm
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.faces_harmonic
import Qpu.General.Lattice.fused
import Qpu.General.Lattice.quantum
import Qpu.General.Lattice.rays
import Qpu.General.Lattice.seed
import Qpu.General.Mint.mint

theorem fusion : fused = faces * mint (bits + seed) ∧ faces = rays + rays := ⟨quantum, faces_harmonic⟩
/-- info: 'fusion' does not depend on any axioms -/
#guard_msgs in #print axioms fusion
