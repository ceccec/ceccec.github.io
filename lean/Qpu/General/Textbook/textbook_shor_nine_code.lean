import Qpu.General.Lattice.n
import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.w

/-- a code of distance d ≥ 2t + 1 corrects t errors: no word lies within t of two codewords, by the triangle inequality of the Hamming distance (Shor's [[9, 1, 3]], a 3 × 3 concatenation, corrects ⌊(3 − 1)/2⌋ = 1 error of each kind). From Mathlib's `hammingDist_triangle`, `hammingDist_comm` (examples: ftqc-all) -/
theorem textbook_shor_nine_code {n : Nat} (x y w : Fin n → Bool) (t : Nat) (hd : 2 * t + 1 ≤ hammingDist x y)
  (hx : hammingDist w x ≤ t) (hy : hammingDist w y ≤ t) : False := by
  have tri := hammingDist_triangle x w y
  rw [hammingDist_comm x w] at tri
  omega
