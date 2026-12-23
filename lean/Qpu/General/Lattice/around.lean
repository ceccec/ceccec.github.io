import Qpu.General.Lattice.coins
import Qpu.General.Lattice.coins_two
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.hexbit
import Qpu.General.Lattice.n_eq
import Qpu.General.Lattice.rays
import Qpu.General.Lattice.vertices
import Qpu.General.Mint.mintOf_succ
import Qpu.General.Mint.mintOf_zero

theorem around : faces = coins * rays := by rw [faces, vertices, hexbit, rays, coins_two, n_eq]; rw [show 3 = 2 + 1 from rfl, mintOf_succ]; rw [show 2 = 1 + 1 from rfl, mintOf_succ]; rw [show 1 = 0 + 1 from rfl, mintOf_succ, mintOf_zero]
