import Qpu.Communication.Coil.coil
import Qpu.Communication.Coil.coil_is_faces
import Qpu.General.AesGcm
import Qpu.General.Lattice.coins
import Qpu.General.Lattice.fused
import Qpu.General.Lattice.next_fused
import Qpu.General.Mint.mint

theorem next_coil : coil * mint (bits + coins) = fused + fused := by rw [coil_is_faces]; exact next_fused
/-- info: 'next_coil' does not depend on any axioms -/
#guard_msgs in #print axioms next_coil
