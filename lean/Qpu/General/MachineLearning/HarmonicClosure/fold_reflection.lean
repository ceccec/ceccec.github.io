import Qpu.General.Lattice.n

namespace Qpu.Harmonic

/-- The reflection about the sum of the two ladders is its own inverse at every harmonic, by `Nat.sub_sub_self`. -/
theorem fold_reflection (n x : Nat) (h : x ≤ n * 872) : n * 872 - (n * 872 - x) = x := Nat.sub_sub_self h

end Qpu.Harmonic
