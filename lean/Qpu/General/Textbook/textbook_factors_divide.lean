import Qpu.General.Lattice.n
import Qpu.General.Octave.c

/-- a part found of an integer, multiplied by the rest, gives the integer back, so it divides it: f · c = n implies f ∣ n. From Mathlib's `Dvd.intro` (examples: algorithm-factor-1000-bit, algorithm-factor-observe, algorithm-factor-mersenne) -/
theorem textbook_factors_divide (f c n : Nat) (h : f * c = n) : f ∣ n := Dvd.intro c h
