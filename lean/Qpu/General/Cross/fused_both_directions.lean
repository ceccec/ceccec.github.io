import Qpu.General.AesGcm
import Qpu.General.Lattice.coins
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.fused
import Qpu.General.Lattice.next_fused
import Qpu.General.Lattice.quantum
import Qpu.General.Lattice.seed
import Qpu.General.Mint.mint

theorem fused_both_directions : (fused = faces * mint (bits + seed)) ∧ (fused + fused = faces * mint (bits + coins)) :=
  ⟨quantum, next_fused⟩
