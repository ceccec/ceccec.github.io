import Qpu.General.Lattice.n
import Qpu.General.MlDsa.k

/-- any key reduced modulo n > 0 combinations is one of the n combinations 0 to n − 1, so the default it names always exists. From Mathlib's `Finset.mem_range` (examples: fold-harmonic) -/
theorem textbook_harmonic_default (n k : Nat) (h : 0 < n) : k % n ∈ Finset.range n := Finset.mem_range.mpr (Nat.mod_lt k h)
