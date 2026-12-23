import Qpu.General.Lattice.n
import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.w

/-- a code of distance d ≥ 2t + 1 corrects t errors: a received word within t of a codeword is farther than t from every other, by the triangle inequality of the Hamming distance (the Steane [[7, 1, 3]] code, two Hamming(7, 4) checks, corrects ⌊(3 − 1)/2⌋ = 1 error of each kind). From Mathlib's `hammingDist_triangle`, `hammingDist_comm` (examples: ftqc-all) -/
theorem textbook_steane_css {n : Nat} (x y w : Fin n → Bool) (t : Nat) (hd : 2 * t + 1 ≤ hammingDist x y) (hx : hammingDist w x ≤ t) :
  t < hammingDist w y := by
  have tri := hammingDist_triangle x w y
  rw [hammingDist_comm x w] at tri
  omega
