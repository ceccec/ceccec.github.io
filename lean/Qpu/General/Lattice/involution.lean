import Qpu.General.Lattice.faces
import Qpu.General.Lattice.faces_harmonic
import Qpu.General.Lattice.rays

theorem involution (face : Nat) : (face + rays + rays) % faces = face % faces := by have h : face + rays + rays = face + faces := (by rw [Nat.add_assoc, faces_harmonic]); rw [h, Nat.add_mod, Nat.mod_self, Nat.add_zero, Nat.mod_mod]
