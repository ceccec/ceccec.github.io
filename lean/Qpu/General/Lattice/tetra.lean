import Qpu.General.Lattice.coins
import Qpu.General.Lattice.coins_two
import Qpu.General.Mint.mint
import Qpu.General.Mint.mintOf_succ
import Qpu.General.Mint.mintOf_zero

theorem tetra : coins + coins = mint coins := by rw [coins_two]; rw [show 2 = 1 + 1 from rfl, mintOf_succ]; rw [show 1 = 0 + 1 from rfl, mintOf_succ, mintOf_zero]
