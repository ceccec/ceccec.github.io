import Qpu.General.Lattice.around
import Qpu.General.Lattice.coins_two
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.rays

theorem faces_harmonic : faces = rays + rays := by rw [around, coins_two, Nat.two_mul]
