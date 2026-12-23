import Qpu.General.AesGcm
import Qpu.General.Lattice.coins
import Qpu.General.Lattice.coins_two
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.fused
import Qpu.General.Lattice.seed_eq
import Qpu.General.Mint.mint
import Qpu.General.Mint.mintOf_succ

theorem next_fused : faces * mint (bits + coins) = fused + fused := by rw [fused, coins_two, seed_eq]; rw [show bits + 2 = bits + 1 + 1 from rfl, mintOf_succ, Nat.mul_add]
