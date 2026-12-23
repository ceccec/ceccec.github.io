import Qpu.General.AesGcm
import Qpu.General.Lattice.coins
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.fused
import Qpu.General.Lattice.next_fused
import Qpu.General.Mint.mint

/-- FUSED COMPLETENESS: quantum defines multiplicatively; can be distributed additively. -/
theorem fused_additive_form : fused + fused = faces * mint (bits + coins) := next_fused
